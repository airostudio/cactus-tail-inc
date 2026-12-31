"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { HeroBanner } from "@/lib/data/cms";

// Photos live in public/hero/ (see public/hero/README.md). Each slide carries its own headline.
const SLIDES = [
  {
    src: "/hero/desert-rebels-backstage.webp",
    focus: "76% top",
    alt: "Three men backstage in black denim, leather and band tees, the front one in a Desert Rebels shirt",
    headline: "Made for the Encore",
    body: "Black denim, leather and band tees that still look right long after the house lights come up.",
  },
  {
    src: "/hero/desert-rebels-highway.webp",
    focus: "68% top",
    alt: "Two men beside a motorcycle on a desert highway at sunset, one in a Desert Rebels shirt",
    headline: "Chase the Sunset",
    body: "Denim, suede and leather for open roads and late arrivals.",
  },
  {
    src: "/hero/desert-rebels-studio.webp",
    focus: "70% top",
    alt: "Black and white photo of two men in a recording studio, one in an armchair wearing a Desert Rebels shirt",
    headline: "Loud by Nature",
    body: "Rock menswear and accessories for late sessions: leather jackets, worn-in tees, chains and rings.",
  },
  {
    src: "/hero/desert-rebels-alley.webp",
    focus: "78% top",
    alt: "Three men walking down a wet, neon-lit street at night, the front one in a Desert Rebels shirt",
    headline: "Own the Night",
    body: "Washed tees, cargos, flannel and bombers for when the city switches on.",
  },
  {
    src: "/hero/desert-rebels-garage.webp",
    focus: "68% top",
    alt: "Two men with a classic muscle car outside a desert workshop, one in a Desert Rebels shirt",
    headline: "Built for the Long Road",
    body: "Hard-wearing denim, boots and hardware. Rock menswear that only gets better with miles on it.",
  },
];

const HOLD_MS = 6000;
const FADE_MS = 2000;
const TEXT_FADE_MS = 700;

/**
 * Crossfading hero: photo and words change together. The order is fixed so the headline shown on
 * first paint doesn't swap out as the page hydrates. A banner configured in admin replaces the
 * per-slide words on every slide.
 */
export default function HeroSlideshow({ banner }: { banner: HeroBanner }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const custom = banner.id !== "fallback";

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((i) => (i + 1) % SLIDES.length);
    }, HOLD_MS);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <div className="absolute inset-0">
        {SLIDES.map((slide, i) => (
          <Image
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            fill
            priority={i === 0}
            sizes="100vw"
            // Right of centre so narrow screens keep the lead model in frame.
            className="object-cover transition-opacity ease-in-out"
            style={{ objectPosition: slide.focus, transitionDuration: `${FADE_MS}ms`, opacity: i === activeIndex ? 1 : 0 }}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent" />
      <div className="container-page relative pb-16 sm:pb-24 text-warm-50">
        <p className="eyebrow text-stone-300 mb-4">Rock Menswear &amp; Accessories</p>
        {/* All slides share one grid cell, so the buttons below don't move as the words change. */}
        <div className="grid">
          {(custom ? [banner] : SLIDES).map((copy, i) => {
            const Heading = i === 0 ? "h1" : "h2";
            const active = custom || i === activeIndex;
            return (
              <div
                key={copy.headline}
                className={`[grid-area:1/1] self-end transition-[opacity,visibility] ${active ? "visible opacity-100" : "invisible opacity-0"}`}
                // The old words leave before the new ones arrive, so two headlines never overlap.
                style={{ transitionDuration: `${TEXT_FADE_MS}ms`, transitionDelay: active ? `${TEXT_FADE_MS}ms` : "0ms" }}
              >
                <Heading className="font-serif text-5xl sm:text-7xl leading-[1.05] max-w-2xl">{copy.headline}</Heading>
                <p className="mt-6 max-w-lg text-stone-200 text-base leading-relaxed">{copy.body}</p>
              </div>
            );
          })}
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href={banner.primaryCta.href} className="btn-primary bg-warm-50 text-ink-950 hover:bg-stone-200">
            {banner.primaryCta.label}
          </Link>
          {banner.secondaryCta && (
            <Link href={banner.secondaryCta.href} className="btn-secondary border-warm-50 text-warm-50 hover:bg-warm-50 hover:text-ink-950">
              {banner.secondaryCta.label}
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
