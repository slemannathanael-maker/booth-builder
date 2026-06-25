import { NextRequest } from "next/server";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { getTemplate } from "@/lib/templates";
import { fontPairings } from "@/lib/fonts";
import {
  uploadFile,
  createDeployment,
  pollDeployment,
  disableSSO,
} from "@/lib/vercel";

// On Vercel: /var/task/templates (bundled). Locally: booth-builder/templates.
const TEMPLATES_ROOT =
  process.env.TEMPLATES_ROOT ?? path.join(process.cwd(), "templates");

const SKIP_DIRS = new Set([
  "node_modules",
  ".next",
  ".vercel",
  ".git",
  "dist",
  ".turbo",
]);

const BINARY_EXTENSIONS = new Set([
  ".ico", ".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg",
  ".woff", ".woff2", ".ttf", ".eot",
]);

// Maps the 8 semantic custom-color roles to CSS variable names for each template
type ColorRole = "background" | "nav" | "surface" | "brand" | "brandText" | "heading" | "body" | "accent";
const CUSTOM_COLOR_VAR_MAPS: Record<string, Partial<Record<ColorRole, string[]>>> = {
  romantic: {
    background: ["--color-cream"],
    nav:        ["--color-petal"],
    surface:    ["--color-petal"],
    brand:      ["--color-rose"],
    heading:    ["--color-ink"],
    body:       ["--color-muted"],
    accent:     ["--color-sage"],
  },
  earthy: {
    background: ["--color-linen"],
    nav:        ["--color-sand"],
    surface:    ["--color-sand"],
    brand:      ["--color-terra"],
    heading:    ["--color-bark"],
    body:       ["--color-muted"],
    accent:     ["--color-sage"],
  },
  maximalist: {
    background: ["--color-ivory"],
    nav:        ["--color-cobalt"],
    brand:      ["--color-coral"],
    heading:    ["--color-ink"],
    body:       ["--color-muted"],
    accent:     ["--color-gold"],
  },
  luxury: {
    background: ["--color-jet"],
    nav:        ["--color-dark"],
    surface:    ["--color-charcoal"],
    brand:      ["--color-gold"],
    brandText:  ["--color-jet"],
    heading:    ["--color-ivory"],
    body:       ["--color-muted"],
    accent:     ["--color-gold-dim"],
  },
};

function buildCustomColorOverrides(
  templateId: string,
  colors: Record<string, string>
): Record<string, string> {
  const map = CUSTOM_COLOR_VAR_MAPS[templateId];
  if (!map) return {};

  const overrides: Record<string, string> = {};
  for (const [role, vars] of Object.entries(map)) {
    const hex = colors[role as ColorRole];
    if (hex && vars) {
      for (const v of vars) overrides[v] = hex;
    }
  }
  return overrides;
}

function buildBroadColorCss(colors: Record<string, string>): string {
  const bg        = colors.background ?? "#ffffff";
  const nav       = colors.nav        ?? bg;
  const surface   = colors.surface    ?? "#f5f5f5";
  const brand     = colors.brand      ?? "#333333";
  const brandText = colors.brandText  ?? bg;
  const heading   = colors.heading    ?? "#000000";
  const body      = colors.body       ?? "#333333";
  const accent    = colors.accent     ?? "#888888";
  return `
/* ── Custom color override ── */
:root {
  --custom-bg: ${bg};
  --custom-nav: ${nav};
  --custom-surface: ${surface};
  --custom-brand: ${brand};
  --custom-brand-text: ${brandText};
  --custom-heading: ${heading};
  --custom-body: ${body};
  --custom-accent: ${accent};
}
body, .bg-background, main { background-color: var(--custom-bg) !important; color: var(--custom-body) !important; }
nav, header, .navbar, [class*="nav-"] { background-color: var(--custom-nav) !important; }
h1, h2, h3, h4 { color: var(--custom-heading) !important; }
p, li, span, td { color: var(--custom-body) !important; }
a[class*="btn"], button[class*="btn"], [class*="cta"] { background-color: var(--custom-brand) !important; color: var(--custom-brand-text) !important; }
[class*="accent"], [class*="badge"], [class*="tag"] { color: var(--custom-accent) !important; }
`.trim();
}

function buildFontCss(fontId: string): string {
  const fp = fontPairings.find((f) => f.id === fontId);
  if (!fp) return "";

  return `
/* ── Custom font override ── */
@import url("${fp.importUrl}");

body, p, a, span, button, input, textarea, select, li, td, th, label {
  font-family: ${fp.bodyCss} !important;
}
h1, h2, h3, h4, h5, h6,
.font-display, .font-serif, .font-script,
[class*="font-display"], [class*="font-serif"], [class*="font-script"],
[class*="font-playfair"], [class*="font-cormorant"], [class*="font-garamond"],
[class*="font-dm-serif"], [class*="font-libre"], [class*="font-baskerville"] {
  font-family: ${fp.headingCss} !important;
}
`.trim();
}

function readDirRecursive(
  dir: string,
  base: string,
  results: { rel: string; abs: string }[] = []
): { rel: string; abs: string }[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name.startsWith(".") && entry.name !== ".gitignore") continue;
    if (SKIP_DIRS.has(entry.name)) continue;

    const absPath = path.join(dir, entry.name);
    const relPath = path.relative(base, absPath);

    if (entry.isDirectory()) {
      readDirRecursive(absPath, base, results);
    } else {
      results.push({ rel: relPath, abs: absPath });
    }
  }
  return results;
}

function applyReplacements(
  content: string,
  replacements: Record<string, string>
): string {
  let result = content;
  for (const [from, to] of Object.entries(replacements)) {
    const escaped = from.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    result = result.replace(new RegExp(escaped, "g"), to);
  }
  return result;
}

function generateSlug(name: string): string {
  const base = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  const suffix = crypto.randomBytes(3).toString("hex");
  return `${base}-${suffix}`;
}

function send(
  controller: ReadableStreamDefaultController,
  data: Record<string, unknown>
) {
  const encoder = new TextEncoder();
  controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
}

function parseDataUrl(dataUrl: string): { buffer: Buffer; ext: string } | null {
  const m = dataUrl.match(/^data:image\/([a-zA-Z+]+);base64,(.+)$/);
  if (!m) return null;
  const rawExt = m[1].toLowerCase();
  const ext = rawExt === "svg+xml" ? "svg" : rawExt === "jpeg" ? "jpg" : rawExt;
  return { buffer: Buffer.from(m[2], "base64"), ext };
}

function injectGalleryPhotos(text: string, localPaths: string[]): string {
  if (!localPaths.length) return text;
  // Allow src to resolve local paths instead of always building the Unsplash URL
  text = text.replace(
    /src=\{`https:\/\/images\.unsplash\.com\/photo-\$\{photo\.id\}`\}/g,
    "src={photo.id.startsWith('/') ? photo.id : `https://images.unsplash.com/photo-${photo.id}`}"
  );
  // Replace photo IDs with local paths for the first N entries
  let idx = 0;
  text = text.replace(
    /\{ id: "([0-9a-f-]+)", alt: "[^"]*" \}/g,
    (match) => {
      if (idx < localPaths.length) {
        const path = localPaths[idx++];
        return match.replace(/id: "[^"]+"/, `id: "${path}"`);
      }
      return match;
    }
  );
  return text;
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const {
    templateId,
    theme: themeId,
    businessName,
    tagline,
    email,
    phone,
    city,
    customColors: customColorsRaw,
    fontPairing: fontPairingId,
    logoData,
    galleryData: galleryDataRaw,
  } = body;

  // Parse logo and gallery uploads
  const parsedLogo = logoData ? parseDataUrl(logoData) : null;
  const galleryDataUrls: string[] = galleryDataRaw ? JSON.parse(galleryDataRaw) : [];
  const parsedGallery = galleryDataUrls
    .map((d) => parseDataUrl(d))
    .filter(Boolean) as { buffer: Buffer; ext: string }[];

  const template = getTemplate(templateId);
  if (!template) {
    return Response.json({ error: "Unknown template" }, { status: 400 });
  }

  const templateDir = path.join(TEMPLATES_ROOT, template.dir);
  if (!fs.existsSync(templateDir)) {
    return Response.json(
      { error: `Template directory not found: ${templateDir}` },
      { status: 500 }
    );
  }

  const slug = generateSlug(businessName);

  const stream = new ReadableStream({
    async start(controller) {
      try {
        send(controller, { status: "preparing", message: "Reading template files…" });

        // Resolve color theme or custom colors
        const isCustomColors = themeId === "custom" && customColorsRaw;
        let parsedCustomColors: Record<string, string> = {};
        if (isCustomColors) {
          try {
            parsedCustomColors = JSON.parse(customColorsRaw);
          } catch {
            // fall back to default theme if JSON parse fails
          }
        }

        const selectedTheme =
          template.themes.find((t) => t.id === themeId) ?? template.themes[0];

        // CSS variable overrides — either from preset theme or custom colors
        const cssVarOverrides: Record<string, string> = isCustomColors
          ? buildCustomColorOverrides(templateId, parsedCustomColors)
          : selectedTheme.cssOverrides;

        // Font CSS to append to globals.css
        const fontCss = fontPairingId ? buildFontCss(fontPairingId) : "";

        // Build text replacement map
        const replacements: Record<string, string> = {
          [template.defaultName]: businessName,
          [template.defaultEmail]: email,
          [template.defaultPhone]: phone,
        };

        // Nav/logo short names that differ from defaultName
        const navShortNames: Record<string, string> = {
          romantic: "Bloom",
          earthy: "Grove",
          maximalist: "Viva",
          luxury: "NOIR",
        };
        const navShort = navShortNames[templateId];
        if (navShort) replacements[navShort] = businessName;

        // City placeholder replacements
        if (city) {
          replacements["[City, State]"] = city;
          replacements["Available nationwide"] = city;
          replacements["London & Worldwide"] = city;
          replacements["New York & Beyond"] = city;
          replacements["Available 7 days a week"] = city;
        }

        // Tagline replacement
        if (tagline) {
          const taglinePhrases = [
            "Dreamy photo booth experiences for weddings and celebrations. Soft prints, lasting memories.",
            "Grove brings organic, warmly crafted photo experiences to weddings,\n              birthday parties, corporate events, and every celebration worth\n              remembering. No studio gloss. Just real light, real people, real\n              memories.",
            "Photo booths for events that refuse to be boring.",
            "Premium photo booths for weddings, galas, corporate events, and private occasions.",
            "Bespoke photo booth experiences for weddings, galas, and private events.",
            "The most fun photo booth rental around.",
            "Handcrafted photo booth rentals with a timeless touch.",
            "A photo booth built for weddings. Guests strike a pose, prints come out in seconds, and everyone leaves with something to keep.",
          ];
          for (const phrase of taglinePhrases) {
            replacements[phrase] = tagline;
          }
        }

        const allFiles = readDirRecursive(templateDir, templateDir);

        // Compute gallery local paths (e.g. /gallery/photo-1.jpg)
        const galleryLocalPaths = parsedGallery.map((_, i) => `/gallery/photo-${i + 1}.jpg`);

        send(controller, {
          status: "preparing",
          message: `Customizing ${allFiles.length} files…`,
        });

        const preparedFiles: { path: string; content: Buffer }[] = [];

        // Inject uploaded logo
        if (parsedLogo) {
          preparedFiles.push({
            path: `public/logo.${parsedLogo.ext}`,
            content: parsedLogo.buffer,
          });
        }

        // Inject gallery photos
        parsedGallery.forEach((photo, i) => {
          preparedFiles.push({
            path: `public/gallery/photo-${i + 1}.jpg`,
            content: photo.buffer,
          });
        });

        for (const { rel, abs } of allFiles) {
          const ext = path.extname(rel).toLowerCase();
          const rawContent = fs.readFileSync(abs);

          if (BINARY_EXTENSIONS.has(ext)) {
            preparedFiles.push({ path: rel, content: rawContent });
          } else {
            let text = rawContent.toString("utf-8");
            text = applyReplacements(text, replacements);

            // Metadata title/description
            if (rel === "app/layout.tsx" || rel === "src/app/layout.tsx") {
              text = text.replace(
                /title:\s*["']([^"']+)["']/,
                `title: "${businessName} | Photo Booth"`
              );
              if (tagline) {
                text = text.replace(
                  /description:\s*["']([^"']+)["']/,
                  `description: "${tagline}"`
                );
              }
            }

            // CSS variable overrides (preset theme or mapped custom colors)
            const isGlobalsCss =
              rel === "app/globals.css" || rel === "src/app/globals.css";

            if (isGlobalsCss && Object.keys(cssVarOverrides).length > 0) {
              for (const [varName, value] of Object.entries(cssVarOverrides)) {
                const escaped = varName.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
                text = text.replace(
                  new RegExp(`(${escaped}:\\s*)#[0-9a-fA-F]{3,8}`, "g"),
                  `$1${value}`
                );
              }
            }

            // Append font override CSS at the end of globals.css
            if (isGlobalsCss && fontCss) {
              text = text + "\n\n" + fontCss + "\n";
            }

            // Replace gallery photos with user-uploaded ones
            if (galleryLocalPaths.length > 0 && rel.endsWith("gallery/page.tsx")) {
              text = injectGalleryPhotos(text, galleryLocalPaths);
            }

            // For custom colors on templates without full CSS variable maps,
            // inject a broad CSS override block so all 8 roles apply
            if (isGlobalsCss && isCustomColors) {
              const broadCss = buildBroadColorCss(parsedCustomColors);
              text = text + "\n\n" + broadCss + "\n";
            }

            preparedFiles.push({
              path: rel,
              content: Buffer.from(text, "utf-8"),
            });
          }
        }

        send(controller, { status: "uploading", message: "Uploading files to Vercel…" });

        const deployFiles: { file: string; sha: string; size: number }[] = [];
        for (const { path: filePath, content } of preparedFiles) {
          const sha = await uploadFile(content);
          deployFiles.push({ file: filePath, sha, size: content.length });
        }

        send(controller, { status: "deploying", message: "Creating deployment…" });

        const { id: deploymentId } = await createDeployment(slug, deployFiles);

        send(controller, {
          status: "building",
          message: "Building your site (this takes about a minute)…",
        });

        const result = await pollDeployment(deploymentId);

        if (result === "ERROR") {
          send(controller, {
            status: "error",
            message: "Build failed. Please try again.",
          });
          controller.close();
          return;
        }

        await disableSSO(slug);

        const liveUrl = `https://${slug}.vercel.app`;
        send(controller, { status: "done", message: "Your site is live!", url: liveUrl });
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "An unexpected error occurred";
        send(controller, { status: "error", message });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
