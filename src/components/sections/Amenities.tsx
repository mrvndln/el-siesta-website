"use client";

import { motion } from "framer-motion";

import Container from "@/components/layout/Container";
import { AMENITIES } from "@/data/amenities";

export default function Amenities() {
  return (
    <section className="py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-600">
            Resort Amenities
          </span>

          <h2 className="mt-4 text-4xl font-semibold lg:text-5xl">
            Everything You Need for a Relaxing Stay
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Designed with comfort and convenience in mind, EL Siesta Hotel &
            Resort offers amenities that make every visit enjoyable.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {AMENITIES.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="group rounded-3xl border border-neutral-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-amber-200 hover:shadow-xl"
              >
                <div className="mb-6 inline-flex rounded-2xl bg-amber-50 p-4 transition-colors group-hover:bg-amber-100">
                  <Icon className="size-7 text-amber-600" />
                </div>

                <h3 className="mb-3 text-xl font-semibold">{item.title}</h3>

                <p className="leading-7 text-muted-foreground">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
