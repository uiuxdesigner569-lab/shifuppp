import { useRef } from "react";
import { Link } from "@/lib/router-compat";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { useI18n } from "@/i18n";
import coverSherbeni from "@/assets/cover-sherbeni.jpg.asset.json";
import coverBigHero from "@/assets/cover-big-hero.jpg.asset.json";
import coverBitWByte from "@/assets/cover-bit-w-byte.jpg.asset.json";
import coverSigma from "@/assets/cover-sigma.jpg.asset.json";
import coverKitopia from "@/assets/cover-kitopia-lab.jpg.asset.json";
import coverNash from "@/assets/cover-nash-academy.jpg.asset.json";
import coverSherbo from "@/assets/cover-sherbo-assistant.jpg.asset.json";

/** Real project covers shown as the tile row. Decorative here: the work
 *  section below carries the names and links. */
const TILES = [coverKitopia, coverBigHero, coverSigma, coverSherbeni, coverBitWByte, coverNash, coverSherbo];

/** Vertical stagger per tile so the row reads as a skyline, not a strip. */
const TILE_OFFSET = ["mt-10", "mt-0", "mt-14", "mt-4", "mt-14", "mt-0", "mt-10"];

export function HeroSection() {
  const { t } = useI18n();
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-rise", { y: 28, opacity: 0, duration: 0.8, stagger: 0.09, clearProps: "transform,opacity" }).from(
        ".hero-tile",
        { y: 120, opacity: 0, duration: 1, stagger: 0.07, ease: "expo.out", clearProps: "opacity" },
        "-=0.55",
      );

      // Tiles drift apart slightly as the hero scrolls away.
      gsap.utils.toArray<HTMLElement>(".hero-tile").forEach((tile, i) => {
        gsap.to(tile, {
          yPercent: i % 2 === 0 ? -14 : -30,
          ease: "none",
          immediateRender: false,
          scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative overflow-hidden bg-[#050505]"
      data-testid="section-hero"
    >
      {/* Grid backdrop, faded toward the edges */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.055) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          backgroundPosition: "center top",
          maskImage: "radial-gradient(ellipse 80% 75% at 50% 35%, #000 30%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(ellipse 80% 75% at 50% 35%, #000 30%, transparent 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute left-1/2 top-[38%] h-[520px] w-[900px] max-w-[120vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 blur-[120px]"
        aria-hidden="true"
        style={{ background: "radial-gradient(closest-side, #3A1A53, transparent)" }}
      />

      <div className="container relative z-10 mx-auto flex flex-col items-center px-5 pt-28 text-center sm:px-6 md:px-12 md:pt-36 lg:px-20">
        <div className="hero-rise mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 md:mb-9">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF6B35]" aria-hidden="true" />
          <span className="text-xs font-medium text-white/80 md:text-sm">{t.hero.badge}</span>
          <span className="hidden h-3 w-px bg-white/20 sm:block" aria-hidden="true" />
          <span className="hidden text-xs font-medium text-white/45 sm:block md:text-sm">{t.hero.tagline}</span>
        </div>

        <h1
          className="hero-rise max-w-5xl font-black text-[clamp(2.4rem,10vw,3.5rem)] leading-[0.98] tracking-[-0.04em] text-white md:text-[clamp(3rem,5.4vw,4.75rem)]"
          aria-label={t.hero.headlineLabel}
        >
          {t.hero.headline.map((line, i) => (
            <span key={i} className={`block ${i % 2 === 0 ? "text-white" : "text-[#FF6B35]"}`}>
              {line}
            </span>
          ))}
        </h1>

        <p className="hero-rise mt-6 max-w-xl text-sm font-light leading-relaxed text-white/65 md:mt-8 md:text-lg">
          {t.hero.sub}
        </p>

        <div className="hero-rise mt-8 flex flex-wrap justify-center gap-3 md:mt-10">
          <Link href="/contact" asChild>
            <a data-testid="hero-cta" className="cta-button min-h-11 px-6 text-sm font-bold md:px-7">
              {t.hero.ctaPrimary}
            </a>
          </Link>
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center justify-center rounded-[32px] border border-white/40 bg-transparent px-6 text-sm font-bold text-white transition-colors duration-150 hover:border-white hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] md:px-7"
          >
            {t.hero.ctaSecondary}
          </Link>
        </div>
      </div>

      {/* Tile row: bleeds off both sides and the bottom edge */}
      <div
        className="relative z-10 mt-12 flex h-[190px] justify-center gap-3 sm:h-[230px] md:mt-14 md:h-[270px] md:gap-4"
        aria-hidden="true"
      >
        {TILES.map((cover, i) => (
          <div
            key={cover.asset_id}
            className={`hero-tile aspect-[4/3] h-[170px] shrink-0 overflow-hidden rounded-2xl border border-white/10 bg-[#120a1f] sm:h-[210px] md:h-[250px] md:rounded-3xl ${TILE_OFFSET[i]}`}
          >
            {cover.url && <img src={cover.url} alt="" className="h-full w-full object-cover" />}
          </div>
        ))}
      </div>
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-24 bg-gradient-to-t from-[#050505] to-transparent"
        aria-hidden="true"
      />
    </section>
  );
}
