"use client";

import { useEffect, useRef, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { templates } from "@/lib/templates";

type Phase =
  | "preparing"
  | "uploading"
  | "deploying"
  | "building"
  | "done"
  | "error";

interface ProgressEvent {
  status: Phase;
  message: string;
  url?: string;
}

const PHASE_LABELS: Record<Phase, string> = {
  preparing: "Preparing your template",
  uploading: "Uploading files",
  deploying: "Creating deployment",
  building: "Building your site",
  done: "Live!",
  error: "Error",
};

const PHASES: Phase[] = [
  "preparing",
  "uploading",
  "deploying",
  "building",
  "done",
];

function BuildingContent() {
  const params = useSearchParams();
  const templateId = params.get("template") ?? "";
  const template = templates.find((t) => t.id === templateId);

  const [phase, setPhase] = useState<Phase>("preparing");
  const [message, setMessage] = useState("Starting up…");
  const [siteUrl, setSiteUrl] = useState<string | null>(null);
  const [started, setStarted] = useState(false);
  const logRef = useRef<string[]>([]);
  const [logs, setLogs] = useState<string[]>([]);

  function addLog(msg: string) {
    logRef.current = [...logRef.current, msg];
    setLogs([...logRef.current]);
  }

  useEffect(() => {
    if (started) return;
    setStarted(true);

    const body: Record<string, string> = {
      templateId,
      theme: params.get("theme") ?? "default",
      businessName: params.get("businessName") ?? "",
      tagline: params.get("tagline") ?? "",
      email: params.get("email") ?? "",
      phone: params.get("phone") ?? "",
      city: params.get("city") ?? "",
    };
    const fontPairing = params.get("fontPairing");
    if (fontPairing) body.fontPairing = fontPairing;
    const customColors = params.get("customColors");
    if (customColors) body.customColors = customColors;

    // Pick up logo and gallery photos stored by the builder page
    const logoData = sessionStorage.getItem("bb_logoData");
    const galleryDataRaw = sessionStorage.getItem("bb_galleryData");
    if (logoData) { body.logoData = logoData; sessionStorage.removeItem("bb_logoData"); }
    if (galleryDataRaw) { body.galleryData = galleryDataRaw; sessionStorage.removeItem("bb_galleryData"); }

    (async () => {
      try {
        const res = await fetch("/api/deploy", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });

        if (!res.body) throw new Error("No response body");

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            if (!line.startsWith("data: ")) continue;
            try {
              const event: ProgressEvent = JSON.parse(line.slice(6));
              setPhase(event.status);
              setMessage(event.message);
              addLog(event.message);
              if (event.url) setSiteUrl(event.url);
            } catch {
              // ignore parse errors
            }
          }
        }
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : "Connection error";
        setPhase("error");
        setMessage(msg);
        addLog("Error: " + msg);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentPhaseIdx = PHASES.indexOf(phase === "error" ? "building" : phase);
  const isError = phase === "error";
  const isDone = phase === "done";

  return (
    <div className="max-w-xl mx-auto px-6 py-16">
      {/* Step indicator */}
      <div className="flex items-center gap-0 text-sm mb-12">
        <div className="flex items-center gap-2 text-neutral-400">
          <span className="w-7 h-7 rounded-full bg-black/10 flex items-center justify-center text-xs font-semibold">
            ✓
          </span>
          <span>Choose a template</span>
        </div>
        <div className="w-12 h-px bg-black/20 mx-2" />
        <div className="flex items-center gap-2 text-neutral-400">
          <span className="w-7 h-7 rounded-full bg-black/10 flex items-center justify-center text-xs font-semibold">
            ✓
          </span>
          <span>Your details</span>
        </div>
        <div className="w-12 h-px bg-black/20 mx-2" />
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold">
            3
          </span>
          <span className="font-semibold">Go live</span>
        </div>
      </div>

      {/* Template badge */}
      {template && (
        <div className="flex items-center gap-3 mb-10 p-3 rounded-xl bg-white border border-black/8">
          <div
            className="w-7 h-7 rounded-full flex-shrink-0"
            style={{ background: template.themes[0]?.palette[2] ?? "#888" }}
          />
          <div>
            <p className="font-semibold text-sm">{template.name}</p>
            <p className="text-xs text-neutral-400">{template.style}</p>
          </div>
          <span className="ml-auto text-xs text-neutral-400">
            {params.get("businessName")}
          </span>
        </div>
      )}

      {isDone && siteUrl ? (
        /* Done state */
        <div className="text-center py-8">
          <div className="text-6xl mb-6">🎉</div>
          <h1 className="text-3xl font-bold tracking-tight mb-3">
            Your site is live!
          </h1>
          <p className="text-neutral-500 mb-8">
            Share this link with your clients.
          </p>
          <a
            href={siteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full py-4 rounded-full bg-black text-white font-semibold text-base hover:bg-neutral-800 transition-colors mb-4 text-center"
          >
            Open your site ↗
          </a>
          <div className="flex items-center gap-2 bg-white border border-black/10 rounded-xl px-4 py-3 mb-8">
            <span className="text-sm text-neutral-500 truncate flex-1">
              {siteUrl}
            </span>
            <button
              onClick={() => navigator.clipboard?.writeText(siteUrl)}
              className="text-xs font-semibold text-neutral-700 hover:text-black shrink-0 transition-colors"
            >
              Copy
            </button>
          </div>
          <a
            href="/"
            className="text-sm text-neutral-400 hover:text-black underline underline-offset-2 transition-colors"
          >
            Build another site
          </a>
        </div>
      ) : isError ? (
        /* Error state */
        <div className="text-center py-8">
          <div className="text-5xl mb-6">⚠️</div>
          <h1 className="text-2xl font-bold mb-3">Something went wrong</h1>
          <p className="text-neutral-500 mb-8 text-sm">{message}</p>
          <a
            href="/"
            className="inline-block px-8 py-3 rounded-full bg-black text-white font-semibold text-sm hover:bg-neutral-800 transition-colors"
          >
            Try again
          </a>
        </div>
      ) : (
        /* Building state */
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">
            Building your site…
          </h1>
          <p className="text-neutral-500 mb-10">
            This usually takes about 60 seconds.
          </p>

          {/* Progress steps */}
          <div className="space-y-3 mb-10">
            {PHASES.filter((p) => p !== "done").map((p, i) => {
              const done = i < currentPhaseIdx;
              const active = i === currentPhaseIdx;
              return (
                <div key={p} className="flex items-center gap-4">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-xs flex-shrink-0 transition-all ${
                      done
                        ? "bg-black text-white"
                        : active
                        ? "border-2 border-black"
                        : "border-2 border-black/15"
                    }`}
                  >
                    {done ? (
                      "✓"
                    ) : active ? (
                      <span
                        className="w-3 h-3 rounded-full bg-black"
                        style={{ animation: "pulse 1.5s ease-in-out infinite" }}
                      />
                    ) : null}
                  </div>
                  <span
                    className={`text-sm font-medium transition-colors ${
                      done
                        ? "text-neutral-400 line-through"
                        : active
                        ? "text-black"
                        : "text-neutral-300"
                    }`}
                  >
                    {PHASE_LABELS[p]}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Log */}
          <div className="bg-white rounded-xl border border-black/8 p-4 font-mono text-xs text-neutral-500 space-y-1 min-h-[80px]">
            {logs.map((l, i) => (
              <div key={i} className="flex gap-2">
                <span className="text-neutral-300 select-none">›</span>
                <span>{l}</span>
              </div>
            ))}
            {!isDone && !isError && (
              <div className="flex gap-2 text-neutral-300">
                <span>›</span>
                <span style={{ animation: "pulse 1.5s ease-in-out infinite" }}>
                  {message}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}

export default function BuildingPage() {
  return (
    <Suspense>
      <BuildingContent />
    </Suspense>
  );
}
