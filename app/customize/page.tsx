"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { templates } from "@/lib/templates";

function CustomizeForm() {
  const router = useRouter();
  const params = useSearchParams();
  const templateId = params.get("template") ?? "";
  const template = templates.find((t) => t.id === templateId);

  const [selectedTheme, setSelectedTheme] = useState(
    template?.themes[0]?.id ?? "default"
  );
  const [form, setForm] = useState({
    businessName: "",
    tagline: "",
    email: "",
    phone: "",
    city: "",
  });

  if (!template) {
    return (
      <div className="text-center py-32 text-neutral-400">
        Template not found.{" "}
        <a href="/" className="underline text-black">
          Go back
        </a>
      </div>
    );
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.businessName || !form.email) return;

    const qs = new URLSearchParams({
      template: templateId,
      theme: selectedTheme,
      ...form,
    }).toString();
    router.push(`/building?${qs}`);
  }

  const activeTheme =
    template.themes.find((t) => t.id === selectedTheme) ?? template.themes[0];
  const isValid = form.businessName.trim() && form.email.trim();

  return (
    <div className="max-w-2xl mx-auto px-6 py-16">
      {/* Step indicator */}
      <div className="flex items-center gap-0 text-sm mb-12 flex-wrap gap-y-2">
        <div className="flex items-center gap-2 text-neutral-400">
          <span className="w-7 h-7 rounded-full bg-black/10 flex items-center justify-center text-xs font-semibold">
            ✓
          </span>
          <span>Choose a template</span>
        </div>
        <div className="w-8 md:w-12 h-px bg-black/20 mx-2" />
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold">
            2
          </span>
          <span className="font-semibold">Your details</span>
        </div>
        <div className="w-8 md:w-12 h-px bg-black/20 mx-2" />
        <div className="flex items-center gap-2 text-neutral-400">
          <span className="w-7 h-7 rounded-full border-2 border-black/20 flex items-center justify-center text-xs font-semibold">
            3
          </span>
          <span>Go live</span>
        </div>
      </div>

      {/* Template badge */}
      <div className="flex items-center gap-3 mb-8 p-3 rounded-xl bg-white border border-black/8">
        <div
          className="w-8 h-8 rounded-full flex-shrink-0"
          style={{ background: activeTheme.palette[2] }}
        />
        <div>
          <p className="font-semibold text-sm">{template.name}</p>
          <p className="text-xs text-neutral-400">{template.style}</p>
        </div>
        <a
          href="/"
          className="ml-auto text-xs text-neutral-400 hover:text-black underline underline-offset-2"
        >
          Change template
        </a>
      </div>

      <h1 className="text-3xl font-bold tracking-tight mb-2">
        Customize your site
      </h1>
      <p className="text-neutral-500 mb-10">
        Choose a color theme and enter your business details.
      </p>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Color Theme Selector */}
        <div>
          <label className="block text-sm font-semibold mb-3">
            Color theme
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {template.themes.map((theme) => {
              const isActive = selectedTheme === theme.id;
              return (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => setSelectedTheme(theme.id)}
                  className={`flex items-center gap-3 p-3 rounded-xl border-2 text-left transition-all ${
                    isActive
                      ? "border-black bg-white"
                      : "border-black/10 bg-white hover:border-black/30"
                  }`}
                >
                  {/* Palette strip */}
                  <div className="flex gap-1 flex-shrink-0">
                    {theme.palette.map((color, i) => (
                      <div
                        key={i}
                        className="w-5 h-5 rounded-full border border-white shadow-sm"
                        style={{ background: color }}
                      />
                    ))}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">
                      {theme.name}
                    </p>
                  </div>
                  {isActive && (
                    <div className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center text-[10px] flex-shrink-0">
                      ✓
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Business Details */}
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold mb-2">
              Business name <span className="text-red-500">*</span>
            </label>
            <input
              name="businessName"
              type="text"
              required
              value={form.businessName}
              onChange={handleChange}
              placeholder={template.defaultName}
              className="w-full border border-black/15 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors bg-white"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              Tagline
              <span className="text-neutral-400 font-normal ml-2">
                (optional)
              </span>
            </label>
            <textarea
              name="tagline"
              rows={2}
              value={form.tagline}
              onChange={handleChange}
              placeholder="One or two sentences about your service..."
              className="w-full border border-black/15 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors bg-white resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold mb-2">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                name="email"
                type="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder={template.defaultEmail}
                className="w-full border border-black/15 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors bg-white"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">
                Phone
                <span className="text-neutral-400 font-normal ml-2">
                  (optional)
                </span>
              </label>
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder={template.defaultPhone}
                className="w-full border border-black/15 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors bg-white"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">
              City / Service area
              <span className="text-neutral-400 font-normal ml-2">
                (optional)
              </span>
            </label>
            <input
              name="city"
              type="text"
              value={form.city}
              onChange={handleChange}
              placeholder="New York, NY — or — Available nationwide"
              className="w-full border border-black/15 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-black transition-colors bg-white"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            disabled={!isValid}
            className={`flex-1 py-4 rounded-full font-semibold text-base transition-all ${
              isValid
                ? "bg-black text-white hover:bg-neutral-800"
                : "bg-neutral-200 text-neutral-400 cursor-not-allowed"
            }`}
          >
            Build my site →
          </button>
          <a
            href="/"
            className="flex-shrink-0 px-6 py-4 rounded-full border border-black/15 font-semibold text-sm text-neutral-600 hover:bg-white transition-colors text-center"
          >
            Back
          </a>
        </div>
      </form>
    </div>
  );
}

export default function CustomizePage() {
  return (
    <Suspense>
      <CustomizeForm />
    </Suspense>
  );
}
