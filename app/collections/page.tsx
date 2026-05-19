"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Cart } from "@/components/cart"
import { ArrowRight } from "lucide-react"

const collections = [
  {
    name: "Spring/Summer 2026",
    description: "A celebration of lightness and movement",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=1000&q=90",
    itemCount: 48,
  },
  {
    name: "Autumn/Winter 2025",
    description: "Timeless elegance for the colder months",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1000&q=90",
    itemCount: 52,
  },
  {
    name: "Resort Collection",
    description: "Effortless sophistication for your getaway",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1000&q=90",
    itemCount: 36,
  },
  {
    name: "Atelier Selection",
    description: "Handcrafted pieces from our master artisans",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1000&q=90",
    itemCount: 24,
  },
]

export default function CollectionsPage() {
  return (
    <main>
      <Header />
      <Cart />

      {/* Hero */}
      <section className="pt-32 pb-16 px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-[1400px] mx-auto"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Discover
          </p>
          <h1 className="text-5xl lg:text-6xl font-light tracking-wide mb-4">
            Our Collections
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Explore our carefully curated seasonal collections
          </p>
        </motion.div>
      </section>

      {/* Collections Grid */}
      <section className="px-6 lg:px-12 pb-24">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {collections.map((collection, index) => (
              <motion.div
                key={collection.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link href="/shop" className="group block">
                  <div className="relative aspect-[4/5] overflow-hidden mb-6">
                    <Image
                      src={collection.image}
                      alt={collection.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors duration-300" />
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8">
                      <p className="text-sm tracking-[0.3em] uppercase mb-4 opacity-80">
                        {collection.itemCount} Pieces
                      </p>
                      <h2 className="text-3xl lg:text-4xl font-light tracking-wide text-center mb-4">
                        {collection.name}
                      </h2>
                      <p className="text-center opacity-80 mb-6 max-w-sm">
                        {collection.description}
                      </p>
                      <span className="inline-flex items-center gap-2 text-sm tracking-[0.15em] uppercase border-b border-white/50 pb-1 group-hover:border-white transition-colors">
                        Explore
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32 bg-foreground text-background px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl lg:text-5xl font-light tracking-wide mb-6">
              Need Personal Styling?
            </h2>
            <p className="text-background/60 max-w-xl mx-auto mb-10">
              Our expert stylists are here to help you find the perfect pieces
              for any occasion.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 bg-background text-foreground px-10 py-4 text-sm tracking-[0.2em] uppercase hover:bg-background/90 transition-colors"
            >
              Book an Appointment
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
