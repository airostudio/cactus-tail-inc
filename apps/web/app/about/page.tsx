import type { Metadata } from "next";
import Link from "next/link";
import { renderMarkdown } from "@/lib/markdown";

export const metadata: Metadata = {
  title: "Our Story",
  description: "Rock menswear and accessories for men who dress like the music they play loud.",
};

// Written without claims about founders, manufacturing, certifications or company history — add
// those here once they're established, not before.
const STORY = `Cactus Tail Inc is rock menswear and accessories for men who dress like the music they play loud.

Leather jackets. Black denim. Band tees worn soft. Boots, chains and rings.

We believe style should look lived in. Not precious, not polished to death, and never dictated by whatever is trending this week.

## Rooted in rock and roll

Rock style has always been about more than a leather jacket.

It's an attitude: do it your own way, turn it up and don't apologise for it.

It comes from rehearsal rooms and backstage corridors, garages and long drives, late sessions and early finishes.

That is what Cactus Tail Inc is built on.

## A wardrobe for the road

We think about clothes that keep up.

From the workshop to the show. From a day on the road to a night that runs long.

The pieces are simple and they work together: a good jacket, dark denim, a few tees you reach for first and hardware that finishes the job.

> The best gear looks better with miles on it.

## For the man who does it his way

There's no uniform and no rulebook.

Maybe you play in a band. Maybe you fix engines, pull beers or sit behind a desk until it's time to leave. If the music is loud and the clothes feel like your own, you're in the right place.

## Look after your gear

Buy what you'll wear, learn what it's made of and take care of it.

Through **[The Cactus Tail Journal](/journal)** we'll cover style, care and the culture around the clothes.

**Cactus Tail Inc is for the loud, the quietly confident and everyone who would rather wear something in than throw it out.**`;

export default function AboutPage() {
  return (
    <div className="container-page py-16 sm:py-20">
      <header className="max-w-2xl mx-auto text-center mb-14">
        <p className="eyebrow mb-5">Our Story</p>
        <h1 className="font-serif text-5xl sm:text-6xl mb-6">Cactus Tail Inc</h1>
        <p className="font-serif italic text-xl sm:text-2xl text-stone-600">Loud by nature. Built for the long road.</p>
        <div className="mx-auto mt-10 h-px w-16 bg-accent" aria-hidden />
      </header>

      <div className="max-w-2xl mx-auto text-[17px] leading-[1.8] text-stone-700">{renderMarkdown(STORY)}</div>

      <div className="max-w-2xl mx-auto mt-16 pt-10 border-t border-stone-200 text-center">
        <p className="font-serif text-3xl mb-3">Welcome to Cactus Tail Inc.</p>
        <p className="font-serif italic text-xl text-stone-600 mb-10">Turn it up. Wear it in.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn-primary">
            Shop the collection
          </Link>
          <Link href="/journal" className="btn-secondary">
            Read the Journal
          </Link>
        </div>
      </div>
    </div>
  );
}
