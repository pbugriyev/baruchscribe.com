"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CaretDown,
  List,
  LockSimple,
  X,
} from "@phosphor-icons/react";

const NAV_LINKS = [
  { label: "Benefits", href: "#benefits", id: "benefits" },
  { label: "How it works", href: "#how", id: "how" },
  { label: "FAQ", href: "#faq", id: "faq" },
  { label: "Overseer sign in", href: "/overseer/", id: "overseer" },
];

export function FloatingNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const ids = ["benefits", "how", "faq", "founding"];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="button-sm sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#324E66] focus:px-3 focus:py-2 focus:text-white focus:outline-none focus:ring-2 focus:ring-[#1B2D3D]"
      >
        Skip to main content
      </a>

      <header className="fixed inset-x-0 top-4 z-40 px-4">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-2xl border border-[#9DB6C9]/60 bg-[#F7F4F3]/90 px-4 py-2 backdrop-blur-md">
          <a
            href="#top"
            className="motion-color flex shrink-0 items-center gap-2 rounded-lg py-1 pr-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#324E66]"
          >
            <img
              src="/logo.svg"
              alt="Baruch Scribe"
              className="h-8 w-8 rounded-lg"
            />
            <span className="title-3 text-[#1B2D3D]">Baruch Scribe</span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-6 md:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`title-4 motion-color rounded-md px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#324E66] ${
                    isActive
                      ? "bg-[#324E66]/10 text-[#1B2D3D]"
                      : "text-[#3E566B] hover:text-[#1B2D3D]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#founding"
              className="button-sm motion-color hidden shrink-0 items-center gap-2 rounded-lg bg-[#324E66] px-3 py-2 text-white hover:bg-[#243A4D] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#324E66] focus-visible:ring-offset-2 sm:inline-flex"
            >
              Join the Founding 12
              <ArrowRight size={16} weight="bold" aria-hidden="true" />
            </a>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="motion-color inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#9DB6C9]/60 bg-white text-[#1B2D3D] hover:border-[#324E66] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#324E66] md:hidden"
            >
              {menuOpen ? (
                <X size={20} weight="bold" aria-hidden="true" />
              ) : (
                <List size={20} weight="bold" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <div
        id="mobile-menu"
        aria-hidden={!menuOpen}
        className={`motion-layout fixed inset-0 z-30 flex flex-col justify-between bg-[#F7F4F3]/95 px-6 pb-10 pt-24 backdrop-blur-lg md:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-4">
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              style={{
                transitionDelay: menuOpen
                  ? `${Math.min(idx * 60, 400)}ms`
                  : "0ms",
              }}
              className={`heading-4 motion-layout rounded-xl border border-[#9DB6C9]/60 bg-white px-4 py-4 text-[#1B2D3D] hover:border-[#324E66] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#324E66] ${
                menuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#founding"
          tabIndex={menuOpen ? 0 : -1}
          onClick={() => setMenuOpen(false)}
          className="button-md motion-color inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#324E66] px-3 py-2 text-white hover:bg-[#243A4D] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#324E66]"
        >
          Join the Founding 12
          <ArrowRight size={18} weight="bold" aria-hidden="true" />
        </a>
      </div>
    </>
  );
}

export function ScrollReveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${shown ? "reveal-visible" : "reveal-hidden"} ${className}`}
    >
      {children}
    </div>
  );
}

export function TaglineReveal({ text }: { text: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const words = text.split(" ");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setReducedMotion(true);
      setProgress(1);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const start = vh * 0.85;
      const end = vh * 0.25;
      const raw = (start - rect.top) / (start - end);
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const revealedCount = reducedMotion
    ? words.length
    : Math.max(0, Math.ceil(progress * words.length));

  return (
    <div ref={containerRef} className="mx-auto max-w-[680px] text-center">
      <p className="caption-3 uppercase tracking-widest text-[#526A80]">
        Our mission
      </p>
      <h2 className="heading-2 mt-6 text-[#1B2D3D]">
        {words.map((word, index) => {
          const isLit = index < revealedCount;
          return (
            <span
              key={`${word}-${index}`}
              className="motion-color inline-block"
              style={{ opacity: isLit ? 1 : 0.28 }}
            >
              {word}
              {index < words.length - 1 ? "\u00A0" : ""}
            </span>
          );
        })}
      </h2>
    </div>
  );
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const btnId = `faq-btn-${index}`;

        return (
          <div
            key={item.question}
            className="rounded-xl border border-[#9DB6C9]/60 bg-white"
          >
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="motion-color flex w-full items-center justify-between gap-4 rounded-xl px-6 py-4 text-left text-[#1B2D3D] hover:bg-[#F7F4F3]/60 active:scale-[0.995] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#324E66]"
              >
                <span className="title-3 text-[#1B2D3D]">{item.question}</span>
                <CaretDown
                  size={20}
                  weight="bold"
                  aria-hidden="true"
                  className={`motion-layout shrink-0 text-[#324E66] ${
                    isOpen ? "rotate-180" : "rotate-0"
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!isOpen}
              className="px-6 pb-6 pt-1"
            >
              <p className="body-6 text-[#3E566B]">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

interface FieldErrors {
  name?: string;
  email?: string;
  church?: string;
  role?: string;
  android?: string;
  why?: string;
}

export function FoundingForm() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});

  const validateFields = (form: HTMLFormElement): FieldErrors => {
    const nextErrors: FieldErrors = {};
    const nameVal = (
      (form.elements.namedItem("name") as HTMLInputElement | null)?.value || ""
    ).trim();
    const emailVal = (
      (form.elements.namedItem("email") as HTMLInputElement | null)?.value || ""
    ).trim();
    const churchVal = (
      (form.elements.namedItem("church") as HTMLInputElement | null)?.value ||
      ""
    ).trim();
    const roleVal = (
      (form.elements.namedItem("role") as HTMLSelectElement | null)?.value || ""
    ).trim();
    const androidChecked = form.querySelector<HTMLInputElement>(
      'input[name="android"]:checked'
    );
    const whyVal = (
      (form.elements.namedItem("why") as HTMLTextAreaElement | null)?.value ||
      ""
    ).trim();

    if (!nameVal) {
      nextErrors.name = "Enter your full name.";
    }
    if (!emailVal || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!churchVal) {
      nextErrors.church = "Enter your church or counseling ministry.";
    }
    if (!roleVal) {
      nextErrors.role = "Choose the role that fits you best.";
    }
    if (!androidChecked) {
      nextErrors.android = "Select Yes or No for Android access.";
    }
    if (!whyVal) {
      nextErrors.why = "Share briefly how you plan to test Baruch Scribe.";
    }

    return nextErrors;
  };

  // Validate before document-level capture listener in tester-signup.js runs
  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const form = formRef.current;
    if (!form) return;
    const nextErrors = validateFields(form);
    if (Object.keys(nextErrors).length > 0) {
      e.preventDefault();
      setErrors(nextErrors);
      const firstKey = Object.keys(nextErrors)[0];
      const target = form.querySelector<HTMLElement>(
        firstKey === "android"
          ? 'input[name="android"]'
          : `[name="${firstKey}"]`
      );
      target?.focus();
    } else {
      setErrors({});
    }
  };

  const clearError = (key: keyof FieldErrors) => {
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
  };

  const inputBase =
    "body-6 motion-color mt-2 w-full rounded-lg border bg-white px-3 py-2 text-[#1B2D3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#324E66]";

  return (
    <form
      ref={formRef}
      action="https://formsubmit.co/p.bugriyev@gmail.com"
      method="POST"
      noValidate
      className="space-y-4 rounded-2xl border border-[#9DB6C9]/60 bg-white p-6 sm:p-8"
    >
      <input type="hidden" name="_subject" value="Founding 12 sign-up" />
      <input type="hidden" name="_template" value="table" />
      <input
        type="hidden"
        name="_next"
        value="https://baruchscribe.com/thanks/"
      />
      <input
        type="text"
        name="_honey"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div>
        <label htmlFor="name" className="title-4 block text-[#1B2D3D]">
          Full name
        </label>
        <input
          id="name"
          name="name"
          required
          autoComplete="name"
          aria-invalid={Boolean(errors.name)}
          onChange={() => clearError("name")}
          className={`${inputBase} ${
            errors.name ? "border-[#9B2C2C]" : "border-[#9DB6C9]"
          }`}
        />
        {errors.name && (
          <p role="alert" className="caption-4 mt-1 text-[#9B2C2C]">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="email" className="title-4 block text-[#1B2D3D]">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          onChange={() => clearError("email")}
          className={`${inputBase} ${
            errors.email ? "border-[#9B2C2C]" : "border-[#9DB6C9]"
          }`}
        />
        {errors.email && (
          <p role="alert" className="caption-4 mt-1 text-[#9B2C2C]">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="church" className="title-4 block text-[#1B2D3D]">
          Church or counseling ministry
        </label>
        <input
          id="church"
          name="church"
          required
          aria-invalid={Boolean(errors.church)}
          onChange={() => clearError("church")}
          className={`${inputBase} ${
            errors.church ? "border-[#9B2C2C]" : "border-[#9DB6C9]"
          }`}
        />
        {errors.church && (
          <p role="alert" className="caption-4 mt-1 text-[#9B2C2C]">
            {errors.church}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="role" className="title-4 block text-[#1B2D3D]">
            Role
          </label>
          <select
            id="role"
            name="role"
            required
            defaultValue=""
            aria-invalid={Boolean(errors.role)}
            onChange={() => clearError("role")}
            className={`${inputBase} ${
              errors.role ? "border-[#9B2C2C]" : "border-[#9DB6C9]"
            }`}
          >
            <option value="" disabled>
              Choose one
            </option>
            <option value="Pastor">Pastor</option>
            <option value="Biblical counselor">Biblical counselor</option>
            <option value="Other">Other</option>
          </select>
          {errors.role && (
            <p role="alert" className="caption-4 mt-1 text-[#9B2C2C]">
              {errors.role}
            </p>
          )}
        </div>

        <fieldset>
          <legend className="title-4 block text-[#1B2D3D]">
            Do you have an Android phone?
          </legend>
          <div className="mt-3 flex gap-6">
            <label className="body-6 flex items-center gap-2 text-[#1B2D3D]">
              <input
                type="radio"
                name="android"
                value="Yes"
                required
                onChange={() => clearError("android")}
                className="h-4 w-4 accent-[#324E66]"
              />
              Yes
            </label>
            <label className="body-6 flex items-center gap-2 text-[#1B2D3D]">
              <input
                type="radio"
                name="android"
                value="No"
                required
                onChange={() => clearError("android")}
                className="h-4 w-4 accent-[#324E66]"
              />
              No
            </label>
          </div>
          {errors.android && (
            <p role="alert" className="caption-4 mt-1 text-[#9B2C2C]">
              {errors.android}
            </p>
          )}
        </fieldset>
      </div>

      <div>
        <label htmlFor="why" className="title-4 block text-[#1B2D3D]">
          How would you use Baruch Scribe in your ministry?
        </label>
        <textarea
          id="why"
          name="why"
          rows={3}
          maxLength={500}
          required
          aria-invalid={Boolean(errors.why)}
          onChange={() => clearError("why")}
          className={`${inputBase} ${
            errors.why ? "border-[#9B2C2C]" : "border-[#9DB6C9]"
          }`}
        />
        {errors.why && (
          <p role="alert" className="caption-4 mt-1 text-[#9B2C2C]">
            {errors.why}
          </p>
        )}
      </div>

      <button
        type="submit"
        onClick={handleButtonClick}
        className="button-md motion-color inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#324E66] px-3 py-2 text-white hover:bg-[#243A4D] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#324E66] focus-visible:ring-offset-2"
      >
        Join the Founding 12
        <ArrowRight size={18} weight="bold" aria-hidden="true" />
      </button>

      <p className="caption-5 flex items-center gap-2 text-[#526A80]">
        <LockSimple size={14} weight="bold" aria-hidden="true" className="shrink-0" />
        Your request goes directly to the Baruch Scribe team. No ads, no analytics, and no mailing list.
      </p>
    </form>
  );
}
