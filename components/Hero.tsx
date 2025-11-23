// components/Hero.tsx
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-10 px-4 py-16 md:flex-row md:items-center md:py-24">
        {/* Left: text */}
        <div className="flex-1 space-y-6">
          <p className="text-xs uppercase tracking-[0.25em] text-muted">
            Close-to-home gifting
          </p>

          <h1 className="text-4xl font-semibold leading-tight md:text-5xl text-foreground">
            Homey, hand-picked{" "}
            <span className="text-primary">gift baskets</span> made with love.
          </h1>

          <p className="max-w-xl text-base text-muted">
            Mano is a small, personal business built from home. Choose one of
            our prebuilt baskets or create your own mix of favourite, cozy
            items.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/build"
              className="rounded-full bg-primary px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-primary/90"
            >
              Build your own basket
            </Link>
            <Link
              href="#prebuilt"
              className="rounded-full border border-border px-6 py-2.5 text-sm font-semibold text-foreground hover:bg-border/25"
            >
              Browse prebuilt baskets
            </Link>
          </div>
        </div>

        {/* Right: hero image as a vertical card */}
        <div className="flex-1 flex justify-center md:justify-end">
          <div className="relative w-64 h-80 md:w-80 md:h-[26rem] overflow-hidden rounded-3xl border border-border bg-border/30 shadow-md">
            <Image
              src="/basket1.webp"
              alt="Cozy Mano gift basket"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
