"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function FeaturedSection() {
  return (
    <section className="py-24 lg:py-32 bg-secondary">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/5] overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1000&q=90"
              alt="Featured collection"
              fill
              className="object-cover"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:pl-10"
          >
            <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
              Featured Collection
            </p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-wide mb-6 leading-tight">
              Timeless <br />
              <span className="italic">Elegance</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8 max-w-md">
              Our featured collection embodies the essence of refined luxury.
              Each piece is thoughtfully designed to transcend seasons and trends,
              becoming a treasured part of your wardrobe for years to come.
            </p>
            <div className="space-y-4 mb-10">
              <div className="flex items-center gap-4">
                <span className="w-8 h-[1px] bg-foreground" />
                <p className="text-sm tracking-wide">Hand-selected premium materials</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="w-8 h-[1px] bg-foreground" />
                <p className="text-sm tracking-wide">Artisan craftsmanship</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="w-8 h-[1px] bg-foreground" />
                <p className="text-sm tracking-wide">Sustainable luxury</p>
              </div>
            </div>
            <Link
              href="/collections"
              className="group inline-flex items-center gap-4 bg-foreground text-background px-10 py-4 text-sm tracking-[0.2em] uppercase hover:bg-foreground/90 transition-colors duration-300"
            >
              Explore Collection
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
