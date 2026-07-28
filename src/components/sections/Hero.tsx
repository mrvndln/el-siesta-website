"use client";

import Link from "next/link";
import { motion } from "framer-motion";

import Container from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { HERO } from "@/data/hero";

export default function Hero() {
  return (
    <section className="relative isolate flex min-h-screen items-center overflow-hidden">
      {/* Background Image */}
      <img
        src="/images/hero.jpg"
        alt="EL Siesta Hotel & Resort"
        className="absolute inset-0 h-full w-full object-cover object-[65%_center]"
      />
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/20" />
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-r from-black/65 via-black/30 to-transparent" />{" "}
      {/* Decorative Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.12),transparent_45%)]" />
      <Container className="relative z-10 pt-28 lg:pt-36">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
          }}
          className="max-w-2xl"
        >
          {/* Eyebrow */}
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm text-white backdrop-blur-md">
            ✨ {HERO.eyebrow}
          </span>

          {/* Heading */}
          <h1 className="mt-8 text-5xl font-semibold leading-tight text-white md:text-7xl">
            {HERO.title}
          </h1>

          {/* Description */}
          <p className="mt-8 max-w-2xl text-lg leading-8 text-white/85">
            {HERO.description}
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href={HERO.primaryCTA.href}>
              <Button size="lg">{HERO.primaryCTA.label}</Button>
            </Link>

            <Link href={HERO.secondaryCTA.href}>
              <Button variant="outline" size="lg">
                {HERO.secondaryCTA.label}
              </Button>
            </Link>
          </div>

          {/* Statistics */}
          <div className="mt-16 mb-2 grid max-w-2xl grid-cols-3 gap-6 rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur-xl">
            {HERO.stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-bold text-white">{stat.value}</p>

                <p className="mt-2 text-sm text-white/75">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </Container>
      {/* Bottom Fade */}
      <div className="absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-black/30 to-transparent" />
    </section>
  );
}
