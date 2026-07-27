import Image from "next/image";
import Link from "next/link";

import Container from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { HERO } from "@/data/hero";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden text-white">
      {/* Background Image */}
      <Image
        src="/images/hero/hero.jpg"
        alt="EL Siesta Hotel & Resort"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/55" />

      {/* Content */}
      <Container className="relative z-10">
        <div className="max-w-3xl pt-24">
          <p className="mb-4 uppercase tracking-[0.2em] text-amber-300">
            {HERO.eyebrow}
          </p>
          <h1 className="text-5xl font-semibold leading-tight md:text-7xl">
            {HERO.title}
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-200">
            {HERO.description}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button render={<Link href={HERO.primaryCTA.href} />}>
              {HERO.primaryCTA.label}
            </Button>

            <Button
              variant="outline"
              render={<Link href={HERO.secondaryCTA.href} />}
            >
              {HERO.secondaryCTA.label}
            </Button>
          </div>
          <div className="mt-16 grid grid-cols-3 gap-8 border-t border-white/20 pt-8">
            {HERO.stats.map((item) => (
              <div key={item.label}>
                <h3 className="text-3xl font-bold">{item.value}</h3>

                <p className="mt-2 text-sm text-gray-300">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
