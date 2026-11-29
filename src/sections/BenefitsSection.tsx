import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { Fingerprint, ShieldHalf, Handshake, Rocket } from "lucide-react";
import { useI18n } from "@/i18n";
import logoWhite from "@/assets/brand/logo-white.png";

const pad = (n: number) => String(n).padStart(2, "0");

const PURPLE = "linear-gradient(160deg, #722761 0%, #3A1A53 55%, #2B164C 100%)";
const WARM = "linear-gradient(140deg, #F15533 0%, #FCA125 65%, #FFC11E 100%)";
const INK = "#1B0C30";

/**
 * "Why Shift Up" as a light bento band: a centred statement, then four cards
 * of different weight (brand purple, soft neutral, warm ramp, ink).
 */
export function BenefitsSection() {
  const { t } = useI18n();
  const h = t.headings.benefits;
  const [a, b, c, d] = t.benefits.items;
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.from(".why-head", {
        y: 32,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.1,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: sectionRef.current, start: "top 75%", once: true },
      });
      gsap.from(".why-card", {
        y: 64,
        opacity: 0,
        scale: 0.96,
        duration: 0.9,
        ease: "expo.out",
        stagger: 0.1,
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: ".why-grid", start: "top 82%", once: true },
      });
    },
    { scope: sectionRef },
  );

  const chip = "mx-[0.12em] inline-flex h-[0.82em] w-[0.82em] translate-y-[0.08em] items-center justify-center rounded-full align-baseline";

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#F5F2EC] py-24 md:py-32"
      style={{ color: INK }}
      data-testid="section-benefits"
    >
      <div className="container mx-auto px-6 md:px-12 lg:px-20">
        {/* Centred statement */}
        <div className="mx-auto mb-14 max-w-4xl text-center md:mb-16">
          <div className="why-head mb-6 flex items-center justify-center gap-2.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F15533]" aria-hidden="true" />
            <span className="text-[11px] font-bold tracking-[0.28em] opacity-60">{h.eyebrow}</span>
          </div>
          <h2 className="why-head text-[clamp(2rem,7vw,2.75rem)] font-black leading-[1.08] tracking-[-0.03em] md:text-[clamp(2.75rem,4.6vw,4rem)]">
            {h.lead}
            <span className={chip} style={{ background: PURPLE }} aria-hidden="true">
              <Fingerprint className="h-[0.48em] w-[0.48em] text-white" strokeWidth={2} />
            </span>
            <span className="text-[#F15533]">{h.accent}</span>
            <span className="block">
              <span className="opacity-40">{h.supporting}</span>
              <span className={chip} style={{ background: WARM }} aria-hidden="true">
                <Rocket className="h-[0.48em] w-[0.48em]" strokeWidth={2} style={{ color: INK }} />
              </span>
            </span>
          </h2>
        </div>

        {/* Bento */}
        <div className="why-grid grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* 01 — brand card with inset panel */}
          <article
            className="why-card relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[28px] p-5 text-white lg:min-h-[500px]"
            style={{ background: PURPLE }}
          >
            <Fingerprint
              className="pointer-events-none absolute -end-10 top-10 h-72 w-72 text-white/[0.07]"
              strokeWidth={0.8}
              aria-hidden="true"
            />
            <div className="relative flex items-start justify-between p-2">
              <img src={logoWhite} alt="" className="h-10 w-auto" />
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white" style={{ color: INK }}>
                <Fingerprint className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
              </span>
            </div>
            <div className="relative rounded-[20px] bg-white p-6" style={{ color: INK }}>
              <span className="text-sm font-bold tabular-nums text-[#F15533]">{pad(1)}</span>
              <h3 className="mt-2 text-3xl font-black leading-tight tracking-[-0.03em] md:text-4xl">{a.title}</h3>
              <p className="mt-3 text-sm leading-relaxed opacity-70">{a.desc}</p>
            </div>
          </article>

          {/* 02 — soft neutral */}
          <article className="why-card flex min-h-[340px] flex-col justify-between rounded-[28px] bg-[#E7E2D9] p-7 lg:min-h-[500px]">
            <div className="flex items-start justify-between">
              <span className="text-sm font-bold tabular-nums opacity-55">{pad(2)}</span>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white">
                <ShieldHalf className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
              </span>
            </div>
            <h3 className="text-4xl font-black leading-[1.02] tracking-[-0.03em] md:text-5xl">{b.title}</h3>
            <p className="max-w-sm text-base leading-relaxed opacity-70">{b.desc}</p>
          </article>

          {/* 03 + 04 — stacked pair */}
          <div className="grid gap-4 md:col-span-2 md:grid-cols-2 lg:col-span-1 lg:grid-cols-1">
            <article className="why-card flex min-h-[242px] flex-col justify-between rounded-[28px] p-7" style={{ background: WARM }}>
              <div className="flex items-start justify-between">
                <span className="text-sm font-bold tabular-nums opacity-65">{pad(3)}</span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: INK }}>
                  <Handshake className="h-5 w-5 text-white" strokeWidth={1.8} aria-hidden="true" />
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-black leading-tight tracking-[-0.02em] md:text-[1.75rem]">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed opacity-80">{c.desc}</p>
              </div>
            </article>
            <article className="why-card flex min-h-[242px] flex-col justify-between rounded-[28px] p-7 text-white" style={{ background: "#0d0a12" }}>
              <div className="flex items-start justify-between">
                <span className="text-sm font-bold tabular-nums text-[#FCA125]">{pad(4)}</span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl" style={{ background: WARM, color: INK }}>
                  <Rocket className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                </span>
              </div>
              <div>
                <h3 className="text-2xl font-black leading-tight tracking-[-0.02em] md:text-[1.75rem]">{d.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{d.desc}</p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
