"use client";

import { useState, useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { templates, TemplateInfo } from "@/lib/templates";
import { fontPairings, FontPairing } from "@/lib/fonts";
import TemplatePreview from "./previews";

// ── Color system (8 semantic roles) ──────────────────────────
interface CustomColors {
  background: string;  // page background
  nav: string;         // navigation bar
  surface: string;     // cards & sections
  brand: string;       // buttons & primary accent
  brandText: string;   // text on brand-colored elements
  heading: string;     // H1 / H2 / H3
  body: string;        // paragraph & body text
  accent: string;      // labels, highlights, secondary
}

const COLOR_LABELS: { key: keyof CustomColors; label: string; hint: string }[] = [
  { key: "background", label: "Page Background", hint: "Main page color" },
  { key: "nav",        label: "Navigation",      hint: "Nav bar & header" },
  { key: "surface",    label: "Surface",         hint: "Cards & sections" },
  { key: "brand",      label: "Brand Color",     hint: "Buttons & accents" },
  { key: "brandText",  label: "Button Text",     hint: "Text on buttons" },
  { key: "heading",    label: "Headings",        hint: "H1, H2, H3 text" },
  { key: "body",       label: "Body Text",       hint: "Paragraphs" },
  { key: "accent",     label: "Accent",          hint: "Labels & highlights" },
];

// Map a 5-color palette to all 8 roles for live preview in preset mode
function paletteToColors(p: string[]): CustomColors {
  return {
    background: p[0] ?? "#ffffff",
    nav:        p[0] ?? "#ffffff",
    surface:    p[1] ?? p[0] ?? "#f5f5f5",
    brand:      p[2] ?? "#333333",
    brandText:  p[0] ?? "#ffffff",
    heading:    p[4] ?? "#000000",
    body:       p[4] ?? "#333333",
    accent:     p[3] ?? "#888888",
  };
}

type AppMode   = "preset" | "custom";
type ColorMode = "preset" | "custom";
type MobileTab = "design" | "preview";

// One combined Google Fonts URL for all 8 pairings + Playfair Display for the header
const ALL_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400" +
  "&family=Montserrat:wght@300;400;500;600;700" +
  "&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500" +
  "&family=Nunito:ital,wght@0,400;0,600;0,700;0,800;1,400" +
  "&family=Oswald:wght@300;400;500;600;700" +
  "&family=Source+Sans+3:ital,wght@0,300;0,400;0,600;1,400" +
  "&family=DM+Serif+Display:ital@0;1" +
  "&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400" +
  "&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400" +
  "&family=Lato:ital,wght@0,300;0,400;0,700;1,400" +
  "&family=Raleway:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400" +
  "&family=Open+Sans:ital,wght@0,300;0,400;0,600;1,400" +
  "&display=swap";

export default function Home() {
  const router = useRouter();

  const [appMode, setAppMode] = useState<AppMode>("preset");
  const [templateId, setTemplateId] = useState(templates[0].id);
  const template = templates.find((t) => t.id === templateId)!;

  const [colorMode, setColorMode]         = useState<ColorMode>("preset");
  const [selectedThemeId, setSelectedThemeId] = useState(template.themes[0].id);
  const [customColors, setCustomColors]   = useState<CustomColors>(
    paletteToColors(template.themes[0].palette)
  );

  const [fontId, setFontId]       = useState<string | null>(null);
  const selectedFont               = fontPairings.find((f) => f.id === fontId) ?? null;

  const [fontsReady, setFontsReady] = useState(false);

  const [form, setForm] = useState({
    businessName: "", tagline: "", email: "", phone: "", city: "",
  });

  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [logoData, setLogoData]       = useState<string | null>(null);
  const [galleryPreviews, setGalleryPreviews] = useState<string[]>([]);
  const [galleryData, setGalleryData]         = useState<string[]>([]);

  const [mobileTab, setMobileTab] = useState<MobileTab>("design");

  // Load all fonts at once and force a re-render when they're ready
  useEffect(() => {
    if (!document.getElementById("bb-all-fonts")) {
      const link = document.createElement("link");
      link.id   = "bb-all-fonts";
      link.rel  = "stylesheet";
      link.href = ALL_FONTS_URL;
      document.head.appendChild(link);
    }
    document.fonts.ready.then(() => setFontsReady(true));
  }, []);

  const handleTemplateSelect = useCallback((id: string) => {
    setTemplateId(id);
    const t = templates.find((t) => t.id === id)!;
    setSelectedThemeId(t.themes[0].id);
    setCustomColors(paletteToColors(t.themes[0].palette));
  }, []);

  function handleThemeSelect(themeId: string) {
    setSelectedThemeId(themeId);
    const theme = template.themes.find((t) => t.id === themeId);
    if (theme) setCustomColors(paletteToColors(theme.palette));
  }

  function handleFormChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleColorChange(key: keyof CustomColors, value: string) {
    setCustomColors((prev) => ({ ...prev, [key]: value }));
  }

  function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const data = ev.target?.result as string;
      setLogoPreview(data);
      setLogoData(data);
    };
    reader.readAsDataURL(file);
  }

  function handleGalleryUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []).slice(0, 12);
    if (!files.length) return;
    const loaded: { preview: string; data: string }[] = [];
    let count = 0;
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const d = ev.target?.result as string;
        loaded.push({ preview: d, data: d });
        count++;
        if (count === files.length) {
          setGalleryPreviews((p) => [...p, ...loaded.map((x) => x.preview)].slice(0, 12));
          setGalleryData((p) => [...p, ...loaded.map((x) => x.data)].slice(0, 12));
        }
      };
      reader.readAsDataURL(file);
    });
  }

  const isValid = form.businessName.trim() && form.email.trim();

  // Colors used for the live preview
  const effectiveColorMode: ColorMode = appMode === "preset" ? "preset" : colorMode;
  const selectedThemePalette =
    template.themes.find((t) => t.id === selectedThemeId)?.palette ?? template.themes[0].palette;
  const previewColors: CustomColors =
    effectiveColorMode === "custom"
      ? customColors
      : paletteToColors(selectedThemePalette);

  function handleBuild() {
    if (!isValid) return;
    if (logoData)        sessionStorage.setItem("bb_logoData",    logoData);
    else                 sessionStorage.removeItem("bb_logoData");
    if (galleryData.length) sessionStorage.setItem("bb_galleryData", JSON.stringify(galleryData));
    else                    sessionStorage.removeItem("bb_galleryData");

    const params: Record<string, string> = { template: templateId, ...form };
    if (effectiveColorMode === "preset") {
      params.theme = selectedThemeId;
    } else {
      params.theme        = "custom";
      params.customColors = JSON.stringify(customColors);
    }
    if (fontId && appMode === "custom") params.fontPairing = fontId;
    router.push(`/building?${new URLSearchParams(params).toString()}`);
  }

  // ── JSX ───────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">

      {/* ── Header ── */}
      <header className="bg-white border-b border-black/8 px-6 h-16 flex items-center justify-between flex-shrink-0 sticky top-0 z-40 relative">
        <div className="flex md:hidden items-center gap-1 bg-neutral-100 rounded-full p-1 z-10">
          {(["design", "preview"] as MobileTab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setMobileTab(tab)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all capitalize ${
                mobileTab === tab ? "bg-white shadow-sm text-black" : "text-neutral-500"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span
            className="text-2xl font-bold tracking-tight"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Booth Builder
          </span>
        </div>

        <button
          onClick={handleBuild}
          disabled={!isValid}
          className={`hidden md:block ml-auto z-10 px-5 py-2 rounded-full font-semibold text-sm transition-all ${
            isValid
              ? "bg-black text-white hover:bg-neutral-800"
              : "bg-neutral-200 text-neutral-400 cursor-not-allowed"
          }`}
        >
          Build my site →
        </button>
      </header>

      <div className="flex flex-1 overflow-hidden">

        {/* ── Left: Config ── */}
        <div
          className={`w-full md:w-[440px] lg:w-[480px] flex-shrink-0 flex flex-col border-r border-black/8 bg-white ${
            mobileTab === "preview" ? "hidden md:flex" : "flex"
          }`}
        >
          {/* Mode toggle */}
          <div className="px-5 py-4 border-b border-black/8 flex-shrink-0">
            <div className="flex gap-1 p-1 bg-neutral-100 rounded-full">
              <button
                onClick={() => setAppMode("preset")}
                className={`flex-1 py-2 rounded-full text-sm font-semibold transition-all ${
                  appMode === "preset" ? "bg-white shadow-sm text-black" : "text-neutral-500 hover:text-black"
                }`}
              >
                Start from a template
              </button>
              <button
                onClick={() => setAppMode("custom")}
                className={`flex-1 py-2 rounded-full text-sm font-semibold transition-all ${
                  appMode === "custom" ? "bg-white shadow-sm text-black" : "text-neutral-500 hover:text-black"
                }`}
              >
                Build my own
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto">
            {appMode === "preset" ? (
              /* ═══ Preset Mode ═══ */
              <div className="p-5 space-y-6">

                {/* Template grid — 2-col, larger cards */}
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-widest text-black mb-3">Choose a template</h2>
                  <div className="grid grid-cols-2 gap-3">
                    {templates.map((t) => {
                      const isActive = templateId === t.id;
                      const pal = t.themes[0].palette;
                      return (
                        <button
                          key={t.id}
                          onClick={() => handleTemplateSelect(t.id)}
                          className={`rounded-xl overflow-hidden border-2 text-left transition-all ${
                            isActive ? "border-black shadow-md" : "border-transparent hover:border-black/20 bg-white"
                          }`}
                        >
                          <div className="flex h-14 w-full">
                            {pal.map((c, i) => <div key={i} className="flex-1 h-full" style={{ background: c }} />)}
                          </div>
                          <div className="px-2.5 py-1.5 flex items-center justify-between" style={{ background: pal[0] }}>
                            <div>
                              <p className="text-[11px] font-semibold leading-none" style={{ color: pal[4] ?? "#000" }}>{t.name}</p>
                              <p className="text-[9px] leading-none mt-0.5 opacity-70"  style={{ color: pal[4] ?? "#000" }}>{t.style}</p>
                            </div>
                            {isActive && <span className="text-[10px] font-bold ml-1" style={{ color: pal[2] ?? "#000" }}>✓</span>}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>

                {/* Color theme */}
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-widest text-black mb-3">Color theme</h2>
                  <div className="space-y-2">
                    {template.themes.map((theme) => {
                      const isActive = selectedThemeId === theme.id;
                      return (
                        <button
                          key={theme.id}
                          onClick={() => handleThemeSelect(theme.id)}
                          className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left ${
                            isActive ? "border-black bg-white" : "border-black/8 bg-neutral-50 hover:border-black/20"
                          }`}
                        >
                          <div className="flex gap-1">
                            {theme.palette.map((c, i) => (
                              <div key={i} className="w-5 h-5 rounded-full border border-white shadow-sm" style={{ background: c }} />
                            ))}
                          </div>
                          <span className="text-sm font-medium flex-1">{theme.name}</span>
                          {isActive && <span className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center text-[10px]">✓</span>}
                        </button>
                      );
                    })}
                  </div>
                </section>

                <DetailsForm
                  form={form} template={template} onChange={handleFormChange}
                  logoPreview={logoPreview} onLogoUpload={handleLogoUpload}
                  galleryPreviews={galleryPreviews} onGalleryUpload={handleGalleryUpload}
                  onGalleryClear={() => { setGalleryPreviews([]); setGalleryData([]); }}
                  showGallery={false}
                />

                <div className="md:hidden pb-4">
                  <button onClick={handleBuild} disabled={!isValid}
                    className={`w-full py-4 rounded-full font-semibold text-base transition-all ${isValid ? "bg-black text-white hover:bg-neutral-800" : "bg-neutral-200 text-neutral-400 cursor-not-allowed"}`}>
                    Build my site →
                  </button>
                </div>
              </div>
            ) : (
              /* ═══ Custom Design Mode ═══ */
              <div className="p-5 space-y-6">

                {/* Mini template grid */}
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-widest text-black mb-3">Template</h2>
                  <div className="grid grid-cols-4 gap-2">
                    {templates.map((t) => {
                      const isActive = templateId === t.id;
                      const pal = t.themes[0].palette;
                      return (
                        <button key={t.id} onClick={() => handleTemplateSelect(t.id)} title={t.name}
                          className={`rounded-xl overflow-hidden border-2 transition-all aspect-square flex flex-col ${isActive ? "border-black shadow-md" : "border-transparent hover:border-black/20"}`}>
                          <div className="flex flex-1 w-full">
                            {pal.map((c, i) => <div key={i} className="flex-1 h-full" style={{ background: c }} />)}
                          </div>
                          <div className="px-1.5 py-1 flex items-center justify-between" style={{ background: pal[0] }}>
                            <span className="text-[9px] font-semibold leading-none truncate" style={{ color: pal[4] ?? "#000" }}>{t.name}</span>
                            {isActive && <span className="text-[8px] font-bold ml-1" style={{ color: pal[2] ?? "#000" }}>✓</span>}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                  <p className="text-xs text-neutral-600 mt-2">{template.style} — {template.description}</p>
                </section>

                {/* Colors — preset or full custom */}
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-widest text-black mb-3">Colors</h2>
                  <div className="flex gap-2 mb-4">
                    {(["preset", "custom"] as ColorMode[]).map((mode) => (
                      <button key={mode} onClick={() => setColorMode(mode)}
                        className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-all border-2 ${
                          colorMode === mode ? "border-black bg-black text-white" : "border-black/10 text-neutral-600 hover:border-black/30"
                        }`}>
                        {mode === "preset" ? "Use a preset" : "Pick every color"}
                      </button>
                    ))}
                  </div>

                  {colorMode === "preset" ? (
                    <div className="space-y-2">
                      {template.themes.map((theme) => {
                        const isActive = selectedThemeId === theme.id;
                        return (
                          <button key={theme.id} onClick={() => handleThemeSelect(theme.id)}
                            className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left ${
                              isActive ? "border-black bg-white" : "border-black/8 bg-neutral-50 hover:border-black/20"
                            }`}>
                            <div className="flex gap-1">
                              {theme.palette.map((c, i) => <div key={i} className="w-5 h-5 rounded-full border border-white shadow-sm" style={{ background: c }} />)}
                            </div>
                            <span className="text-sm font-medium flex-1">{theme.name}</span>
                            {isActive && <span className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center text-[10px]">✓</span>}
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    /* Full 8-color picker */
                    <div className="space-y-2.5">
                      {COLOR_LABELS.map(({ key, label, hint }) => (
                        <div key={key} className="flex items-center gap-3">
                          <div className="relative flex-shrink-0">
                            <div className="w-9 h-9 rounded-lg border-2 border-white shadow-md cursor-pointer" style={{ background: customColors[key] }} />
                            <input type="color" value={customColors[key]}
                              onChange={(e) => handleColorChange(key, e.target.value)}
                              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full" aria-label={label} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className="text-sm font-semibold">{label}</span>
                              <span className="text-xs text-neutral-500">{hint}</span>
                            </div>
                            <input type="text" value={customColors[key]}
                              onChange={(e) => { const v = e.target.value; if (/^#[0-9A-Fa-f]{0,6}$/.test(v)) handleColorChange(key, v); }}
                              className="text-xs font-mono text-neutral-500 bg-transparent border-none outline-none w-20" maxLength={7} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </section>

                {/* Fonts */}
                <section>
                  <h2 className="text-xs font-bold uppercase tracking-widest text-black mb-3">Fonts</h2>
                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => setFontId(null)}
                      className={`p-3 rounded-xl border-2 text-left transition-all ${fontId === null ? "border-black bg-white" : "border-black/8 bg-neutral-50 hover:border-black/20"}`}>
                      <p className="text-sm font-semibold mb-0.5">Template Default</p>
                      <p className="text-xs text-neutral-600">Keep original fonts</p>
                    </button>
                    {fontPairings.map((fp) => (
                      <button key={fp.id} onClick={() => setFontId(fp.id)}
                        className={`p-3 rounded-xl border-2 text-left transition-all ${fontId === fp.id ? "border-black bg-white" : "border-black/8 bg-neutral-50 hover:border-black/20"}`}>
                        <p className="text-sm font-semibold mb-0.5 leading-tight" style={{ fontFamily: fp.headingCss }}>{fp.sampleHeading}</p>
                        <p className="text-xs text-neutral-700 mt-1" style={{ fontFamily: fp.bodyCss }}>{fp.name} — {fp.heading}</p>
                      </button>
                    ))}
                  </div>
                </section>

                <DetailsForm
                  form={form} template={template} onChange={handleFormChange}
                  logoPreview={logoPreview} onLogoUpload={handleLogoUpload}
                  galleryPreviews={galleryPreviews} onGalleryUpload={handleGalleryUpload}
                  onGalleryClear={() => { setGalleryPreviews([]); setGalleryData([]); }}
                  showGallery={true}
                />

                <div className="md:hidden pb-4">
                  <button onClick={handleBuild} disabled={!isValid}
                    className={`w-full py-4 rounded-full font-semibold text-base transition-all ${isValid ? "bg-black text-white hover:bg-neutral-800" : "bg-neutral-200 text-neutral-400 cursor-not-allowed"}`}>
                    Build my site →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ── Right: Live preview ── */}
        <div className={`flex-1 flex flex-col min-w-0 overflow-hidden ${mobileTab === "design" ? "hidden md:flex" : "flex"}`}>

          {/* Info bar */}
          <div className="flex items-center gap-3 px-5 py-2.5 bg-white border-b border-black/8 flex-shrink-0 text-xs">
            <div className="flex gap-1.5">
              {selectedThemePalette.map((c, i) => (
                <div key={i} className="w-5 h-5 rounded-full border-2 border-white shadow-sm" style={{ background: c }} />
              ))}
            </div>
            <span className="font-semibold text-black">{template.name}</span>
            <span className="text-neutral-400">·</span>
            <span className="text-neutral-500 truncate">
              {effectiveColorMode === "custom" ? "Custom colors" : template.themes.find((t) => t.id === selectedThemeId)?.name}
            </span>
            {selectedFont && <><span className="text-neutral-400">·</span><span className="text-neutral-500 truncate">{selectedFont.name}</span></>}
            <a href={template.liveUrl} target="_blank" rel="noopener noreferrer"
              className="ml-auto text-neutral-400 hover:text-black underline underline-offset-2 transition-colors flex-shrink-0">
              See original ↗
            </a>
          </div>

          {/* Live mockup — scrollable, updates instantly */}
          <div className="flex-1 overflow-y-auto">
            <TemplatePreview
              templateId={templateId}
              colors={previewColors}
              font={selectedFont}
              businessName={form.businessName || template.defaultName}
              tagline={form.tagline}
              logoPreview={logoPreview}
              galleryPreviews={galleryPreviews}
            />
          </div>

          <div className="px-4 py-2 bg-neutral-50 border-t border-black/6 flex-shrink-0">
            <p className="text-[10px] text-neutral-400 text-center">
              Live preview — every change reflects instantly. Colors & fonts are applied exactly as shown when you build.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}


// ══════════════════════════════════════════════════════════════
// Details Form
// ══════════════════════════════════════════════════════════════
function DetailsForm({
  form, template, onChange, logoPreview, onLogoUpload,
  galleryPreviews, onGalleryUpload, onGalleryClear, showGallery,
}: {
  form: { businessName: string; tagline: string; email: string; phone: string; city: string };
  template: TemplateInfo;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  logoPreview: string | null;
  onLogoUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  galleryPreviews: string[];
  onGalleryUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onGalleryClear: () => void;
  showGallery: boolean;
}) {
  return (
    <section className="space-y-4">
      <h2 className="text-xs font-bold uppercase tracking-widest text-black">Your Details</h2>

      {/* Logo */}
      <div>
        <label className="block text-sm font-semibold mb-1.5">Logo <span className="font-normal text-neutral-500">(optional)</span></label>
        <div className="flex items-center gap-3">
          {logoPreview
            ? <img src={logoPreview} alt="Logo" className="h-12 w-auto max-w-[100px] object-contain rounded border border-black/10 p-1 bg-white" />
            : <div className="h-12 w-16 rounded border-2 border-dashed border-black/20 flex items-center justify-center text-xs text-neutral-400">Logo</div>
          }
          <label className="cursor-pointer px-4 py-2 rounded-lg border-2 border-black/10 text-sm font-semibold hover:border-black/30 transition-colors bg-white">
            {logoPreview ? "Change" : "Upload"}
            <input type="file" accept="image/png,image/jpeg,image/svg+xml,image/webp" onChange={onLogoUpload} className="hidden" />
          </label>
          <span className="text-xs text-neutral-500">PNG, JPG, SVG</span>
        </div>
      </div>

      {/* Business name */}
      <div>
        <label className="block text-sm font-semibold mb-1.5">Business name <span className="text-red-500">*</span></label>
        <input name="businessName" type="text" required value={form.businessName} onChange={onChange}
          placeholder={template.defaultName}
          className="w-full border border-black/15 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-black transition-colors bg-white" />
      </div>

      {/* Tagline */}
      <div>
        <label className="block text-sm font-semibold mb-1.5">Tagline <span className="text-neutral-500 font-normal">(optional)</span></label>
        <textarea name="tagline" rows={2} value={form.tagline} onChange={onChange}
          placeholder="One line about your service…"
          className="w-full border border-black/15 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-black transition-colors bg-white resize-none" />
      </div>

      {/* Email + Phone */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-semibold mb-1.5">Email <span className="text-red-500">*</span></label>
          <input name="email" type="email" required value={form.email} onChange={onChange}
            placeholder={template.defaultEmail}
            className="w-full border border-black/15 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-black transition-colors bg-white" />
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1.5">Phone</label>
          <input name="phone" type="tel" value={form.phone} onChange={onChange}
            placeholder={template.defaultPhone}
            className="w-full border border-black/15 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-black transition-colors bg-white" />
        </div>
      </div>

      {/* City */}
      <div>
        <label className="block text-sm font-semibold mb-1.5">City / Service area</label>
        <input name="city" type="text" value={form.city} onChange={onChange} placeholder="New York, NY"
          className="w-full border border-black/15 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-black transition-colors bg-white" />
      </div>

      {/* Gallery */}
      {showGallery && (
        <div>
          <label className="block text-sm font-semibold mb-1">Gallery photos <span className="text-neutral-500 font-normal">(optional, up to 12)</span></label>
          <p className="text-xs text-neutral-600 mb-2">These replace the placeholder photos in your site's gallery page.</p>
          {galleryPreviews.length > 0 ? (
            <div className="space-y-2">
              <div className="grid grid-cols-4 gap-1.5">
                {galleryPreviews.map((src, i) => (
                  <div key={i} className="aspect-square rounded-lg overflow-hidden border border-black/10">
                    <img src={src} alt={`Gallery ${i + 1}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <label className="cursor-pointer text-xs font-semibold text-neutral-600 hover:text-black underline underline-offset-2">
                  Add more <input type="file" accept="image/*" multiple onChange={onGalleryUpload} className="hidden" />
                </label>
                <span className="text-neutral-300">·</span>
                <button onClick={onGalleryClear} className="text-xs font-semibold text-neutral-600 hover:text-black underline underline-offset-2">Clear all</button>
              </div>
            </div>
          ) : (
            <label className="cursor-pointer flex flex-col items-center justify-center gap-2 h-20 rounded-xl border-2 border-dashed border-black/15 hover:border-black/30 transition-colors bg-neutral-50">
              <span className="text-xl">+</span>
              <span className="text-sm font-semibold">Upload photos</span>
              <span className="text-xs text-neutral-500">JPG, PNG, WebP</span>
              <input type="file" accept="image/*" multiple onChange={onGalleryUpload} className="hidden" />
            </label>
          )}
        </div>
      )}
    </section>
  );
}
