"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { ArrowLeft, Heart, Minus, Plus, ChevronDown } from "lucide-react"
import { products } from "@/lib/data"
import { useStore } from "@/lib/store"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Cart } from "@/components/cart"
import { ProductCard } from "@/components/product-card"
import { notFound } from "next/navigation"
import { use } from "react"

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const product = products.find((p) => p.id === id)

  if (!product) {
    notFound()
  }

  return (
    <main>
      <Header />
      <Cart />
      <ProductDetails product={product} />
      <RelatedProducts currentId={id} category={product.category} />
      <Footer />
    </main>
  )
}

function ProductDetails({ product }: { product: typeof products[0] }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || "")
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || "")
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState("description")
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore()
  const inWishlist = isInWishlist(product.id)

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor)
  }

  const handleWishlist = () => {
    if (inWishlist) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product)
    }
  }

  return (
    <section className="pt-32 pb-20 px-6 lg:px-12">
      <div className="max-w-[1400px] mx-auto">
        {/* Back Link */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-10"
        >
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-sm tracking-[0.15em] uppercase text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Shop
          </Link>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative aspect-[3/4] bg-muted overflow-hidden"
          >
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              priority
            />
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:py-10"
          >
            <p className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-2">
              {product.category}
            </p>
            <h1 className="text-4xl lg:text-5xl font-light tracking-wide mb-4">
              {product.name}
            </h1>
            <p className="text-2xl font-light mb-8">
              ${product.price.toLocaleString()}
            </p>

            {/* Color Selection */}
            {product.colors && product.colors.length > 0 && (
              <div className="mb-8">
                <p className="text-sm tracking-[0.15em] uppercase mb-4">
                  Color: <span className="text-muted-foreground">{selectedColor}</span>
                </p>
                <div className="flex gap-3">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(color)}
                      className={`px-4 py-2 text-sm border transition-colors ${
                        selectedColor === color
                          ? "border-foreground bg-foreground text-background"
                          : "border-border hover:border-foreground"
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Size Selection */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm tracking-[0.15em] uppercase">
                    Size: <span className="text-muted-foreground">{selectedSize}</span>
                  </p>
                  <button className="text-sm underline text-muted-foreground hover:text-foreground transition-colors">
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-14 h-14 text-sm border transition-colors ${
                        selectedSize === size
                          ? "border-foreground bg-foreground text-background"
                          : "border-border hover:border-foreground"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-8">
              <p className="text-sm tracking-[0.15em] uppercase mb-4">Quantity</p>
              <div className="inline-flex items-center border border-border">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-4 hover:bg-muted transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="px-6 text-lg">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="p-4 hover:bg-muted transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-4 mb-10">
              <button
                onClick={handleAddToCart}
                className="flex-1 bg-foreground text-background py-4 text-sm tracking-[0.2em] uppercase hover:bg-foreground/90 transition-colors"
              >
                Add to Bag
              </button>
              <button
                onClick={handleWishlist}
                className={`w-14 border border-border flex items-center justify-center transition-colors ${
                  inWishlist ? "bg-foreground text-background" : "hover:bg-muted"
                }`}
                aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
              >
                <Heart className={`h-5 w-5 ${inWishlist ? "fill-current" : ""}`} />
              </button>
            </div>

            {/* Tabs */}
            <div className="border-t border-border pt-8">
              {["description", "details", "shipping"].map((tab) => (
                <div key={tab} className="border-b border-border">
                  <button
                    onClick={() => setActiveTab(activeTab === tab ? "" : tab)}
                    className="w-full flex items-center justify-between py-4"
                  >
                    <span className="text-sm tracking-[0.15em] uppercase">{tab}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform ${
                        activeTab === tab ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {activeTab === tab && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="pb-4"
                    >
                      {tab === "description" && (
                        <p className="text-muted-foreground leading-relaxed">
                          {product.description}
                        </p>
                      )}
                      {tab === "details" && (
                        <ul className="text-muted-foreground space-y-2">
                          <li>Premium quality materials</li>
                          <li>Expertly crafted by artisans</li>
                          <li>Made in Italy</li>
                          <li>Dry clean only</li>
                        </ul>
                      )}
                      {tab === "shipping" && (
                        <div className="text-muted-foreground space-y-2">
                          <p>Complimentary shipping on orders over $500</p>
                          <p>Standard delivery: 5-7 business days</p>
                          <p>Express delivery: 2-3 business days</p>
                        </div>
                      )}
                    </motion.div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function RelatedProducts({ currentId, category }: { currentId: string; category: string }) {
  const relatedProducts = products
    .filter((p) => p.id !== currentId && p.category === category)
    .slice(0, 4)

  if (relatedProducts.length === 0) {
    const otherProducts = products.filter((p) => p.id !== currentId).slice(0, 4)
    return (
      <section className="py-20 px-6 lg:px-12 bg-secondary">
        <div className="max-w-[1400px] mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl lg:text-4xl font-light tracking-wide text-center mb-12"
          >
            You May Also Like
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {otherProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-20 px-6 lg:px-12 bg-secondary">
      <div className="max-w-[1400px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl lg:text-4xl font-light tracking-wide text-center mb-12"
        >
          You May Also Like
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {relatedProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
