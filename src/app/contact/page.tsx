import type { Metadata } from "next";
import { FadeIn } from "@/components/FadeIn";

const GOOGLE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdxft91QZHdwrBQXhuUiKOkkd74lwzIrTwxgnfq-9MoU24Ivw/viewform";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a logo project with Happywinds Logos. Call, email, or send a brief.",
};

export default function ContactPage() {
  return (
    <div className="pt-24 md:pt-28">
      <div className="site-grid grid items-start gap-10 pb-16 md:grid-cols-[0.9fr_1.1fr] md:gap-12 md:pb-20">
        <FadeIn>
          <p className="eyebrow mb-4">Contact</p>
          <h1 className="display text-4xl md:text-6xl lg:text-7xl">
            Let&rsquo;s talk about your brand.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted md:text-lg">
            Share your brief. We respond with options via WhatsApp or email —
            you choose a direction, we refine with your feedback.
          </p>

          <div className="mt-10 space-y-6">
            <div>
              <p className="eyebrow mb-2">Phone / WhatsApp</p>
              <a
                href="tel:+919664829116"
                className="text-2xl font-semibold tracking-[0.02em] text-ink tabular-nums transition-opacity hover:opacity-60 md:text-3xl"
              >
                +91 96648 29116
              </a>
            </div>
            <div>
              <p className="eyebrow mb-2">Email</p>
              <a
                href="mailto:hihappywinds@gmail.com"
                className="text-lg transition-opacity hover:opacity-60 md:text-xl"
              >
                hihappywinds@gmail.com
              </a>
            </div>
            <div>
              <p className="eyebrow mb-2">Studio hours</p>
              <p className="text-base leading-relaxed text-muted">
                Mon – Sat, 10:00 – 19:00 IST
              </p>
            </div>
          </div>
        </FadeIn>

        <FadeIn delay={0.08} className="md:mt-4">
          <div className="rounded-3xl border border-white/50 bg-white/55 p-6 shadow-[0_20px_60px_rgba(12,12,12,0.06)] backdrop-blur-xl md:p-7">
            <p className="text-xs uppercase tracking-[0.18em] text-muted">
              Project inquiry
            </p>
            <p className="display mt-2 text-2xl text-ink md:text-3xl">
              Start with the brief.
            </p>
            <p className="mt-3 max-w-sm text-base leading-relaxed text-muted">
              Open the inquiry form, share what you need, and we&rsquo;ll get
              back to you via email or WhatsApp.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
              <a
                href={GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2"
              >
                <span className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5">
                  Open inquiry form
                </span>
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-white/70 text-ink backdrop-blur-sm">
                  →
                </span>
              </a>

              <a
                href="https://wa.me/919664829116?text=Hi%20Happywinds%2C%20I'd%20like%20to%20book%20an%20intro%20call."
                target="_blank"
                rel="noopener noreferrer"
                className="text-right"
              >
                <p className="text-xs text-muted">Not yet sure?</p>
                <span className="mt-1 inline-flex rounded-full border border-ink/15 bg-white/50 px-3.5 py-1.5 text-xs text-ink backdrop-blur-sm transition-colors hover:border-ink/35">
                  Book an intro call
                </span>
              </a>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
