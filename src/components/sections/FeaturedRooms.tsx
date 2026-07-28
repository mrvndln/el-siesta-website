"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BedDouble, Users } from "lucide-react";

import Container from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { FEATURED_ROOMS } from "@/data/rooms";

export default function FeaturedRooms() {
  return (
    <section className="bg-neutral-50 py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-600">
            Accommodations
          </span>

          <h2 className="mt-4 text-4xl font-semibold lg:text-5xl">
            Stay in Comfort
          </h2>

          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            Discover thoughtfully designed accommodations that provide comfort,
            relaxation, and everything you need for an unforgettable stay.
          </p>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-3">
          {FEATURED_ROOMS.map((room, index) => (
            <motion.div
              key={room.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.15,
                duration: 0.6,
              }}
              className="group overflow-hidden rounded-3xl bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
            >
              <div className="relative h-72 overflow-hidden">
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
              </div>

              <div className="p-8">
                <h3 className="text-2xl font-semibold">{room.name}</h3>

                <p className="mt-4 leading-7 text-muted-foreground">
                  {room.description}
                </p>

                <div className="mt-6 flex gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Users className="size-4" />
                    {room.guests}
                  </div>

                  <div className="flex items-center gap-2">
                    <BedDouble className="size-4" />
                    {room.bed}
                  </div>
                </div>

                <Link href="/rooms" className="mt-8 block">
                  <Button className="w-full">View Details</Button>
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
