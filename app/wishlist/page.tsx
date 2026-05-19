"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Cart } from "@/components/cart"
import { ProductCard } from "@/components/product-card"
import { useStore } from "@/lib/store"
import { Heart } from "lucide-react"

export default function WishlistPage() {
  const { wishlist } = useStore()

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
            Your Collection
          </p>
          <h1 className="text-5xl lg:text-6xl font-light tracking-wide mb-4">
            Wishlist
          </h1>
          <p className="text-muted-foreground">
            {wishlist.length} {wishlist.length === 1 ? "item" : "items"} saved
          </p>
        </motion.div>
      </section>

      {/* Wishlist Items */}
      <section className="px-6 lg:px-12 pb-24">
        <div className="max-w-[1400px] mx-auto">
          {wishlist.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <Heart className="h-16 w-16 mx-auto mb-6 text-muted-foreground/30" />
              <h2 className="text-2xl font-light mb-4">Your wishlist is empty</h2>
              <p className="text-muted-foreground mb-8">
                Save your favorite pieces for later
              </p>
              <Link
                href="/shop"
                className="inline-block bg-foreground text-background px-10 py-4 text-sm tracking-[0.2em] uppercase hover:bg-foreground/90 transition-colors"
              >
                Start Shopping
              </Link>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
              {wishlist.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
