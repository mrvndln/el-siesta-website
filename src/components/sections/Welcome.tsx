"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

import Container from "@/components/layout/Container";
import { WELCOME } from "@/data/welcome";

export default function Welcome() {
  return (
    <section className="py-28">
      <Container>
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-600">
              {WELCOME.eyebrow}
            </span>

            <h2 className="mt-5 text-4xl font-semibold leading-tight lg:text-5xl">
              {WELCOME.title}
            </h2>

            <p className="mt-8 text-lg leading-8 text-muted-foreground">
              {WELCOME.description}
            </p>

            <div className="mt-10 grid gap-5">
              {WELCOME.features.map((feature) => (
                <div key={feature} className="flex items-center gap-3">
                  <CheckCircle2 className="size-6 text-emerald-600" />

                  <span className="text-lg">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="overflow-hidden rounded-4xl shadow-2xl">
              <Image
                src={WELCOME.image}
                alt="EL Siesta Hotel & Resort"
                width={800}
                height={900}
                className="h-150 w-full object-cover"
              />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-8 -left-8 rounded-3xl bg-white p-6 shadow-xl">
              <p className="text-4xl font-bold text-emerald-700">100+</p>

              <p className="mt-1 text-muted-foreground">Happy Guests</p>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
