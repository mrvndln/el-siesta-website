"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import Container from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { BAYAMBANG_ATTRACTION } from "@/data/attractions";

export default function ExploreBayambang() {
  return (
    <section className="bg-stone-50 py-28">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_1.15fr]">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-sm font-semibold uppercase tracking-[0.35em] text-amber-600">
              {BAYAMBANG_ATTRACTION.eyebrow}
            </span>

            <h2 className="mt-5 text-4xl font-semibold leading-tight lg:text-5xl">
              {BAYAMBANG_ATTRACTION.title}
            </h2>

            <p className="mt-6 text-lg leading-8 text-muted-foreground">
              {BAYAMBANG_ATTRACTION.description}
            </p>

            <div className="mt-10 space-y-5">
              {BAYAMBANG_ATTRACTION.highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="rounded-2xl bg-amber-100 p-3">
                      <Icon className="size-6 text-amber-700" />
                    </div>

                    <div>
                      <h3 className="font-semibold">{item.title}</h3>

                      <p className="mt-1 text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-10">
              <Link href="/attractions">
                <Button size="lg" className="gap-2">
                  Explore Bayambang
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-4xl shadow-2xl">
              <Image
                src={BAYAMBANG_ATTRACTION.image}
                alt="Saint Vincent Ferrer Bamboo Sculpture"
                width={900}
                height={700}
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="h-162.5 w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-6 left-8 rounded-3xl bg-white p-6 shadow-xl">
              <p className="text-3xl font-bold text-amber-700">50.23m</p>

              <p className="mt-1 text-sm text-muted-foreground">
                World's Tallest Supported
                <br />
                Bamboo Sculpture
              </p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
