"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import Container from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { GALLERY } from "@/data/gallery";

export default function GalleryPreview() {
  return (
    <section className="bg-neutral-950 py-28 text-white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-400">
            Gallery
          </span>

          <h2 className="mt-4 text-4xl font-semibold lg:text-5xl">
            Experience EL Siesta Through Every Moment
          </h2>

          <p className="mt-6 text-lg leading-8 text-neutral-300">
            Explore the beauty of our resort, from relaxing accommodations and
            refreshing pools to memorable celebrations and peaceful
            surroundings.
          </p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-4 md:grid-rows-2">
          {GALLERY.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
              }}
              className={`group relative overflow-hidden rounded-3xl ${
                index === 0
                  ? "md:col-span-2 md:row-span-2 h-[520px]"
                  : "h-[250px]"
              }`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes={
                  index === 0
                    ? "(max-width: 768px) 100vw, 50vw"
                    : "(max-width: 768px) 100vw, 25vw"
                }
                className="object-cover transition duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent opacity-70 transition-opacity group-hover:opacity-100" />

              <div className="absolute bottom-6 left-6">
                <h3 className="text-xl font-semibold">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <Link href="/gallery">
            <Button size="lg" className="gap-2">
              View Full Gallery
              <ArrowRight className="size-4" />
            </Button>
          </Link>
        </div>
      </Container>
    </section>
  );
}
