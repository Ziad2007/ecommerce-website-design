"use client"

import { motion } from "framer-motion"
import { ProductCard } from "./product-card"
import { products } from "@/lib/data"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function NewCollection() {
  return (
    <section className="py-24 lg:py-32 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Just Arrived
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-wide mb-6">
            New Collection
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
            Discover our latest arrivals, meticulously crafted with the finest materials
            for the discerning fashion connoisseur.
          </p>
        </motion.div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {products.slice(0, 4).map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Link
            href="/shop"
            className="group inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase border-b border-foreground pb-2 hover:opacity-60 transition-opacity"
          >
            View All Products
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
