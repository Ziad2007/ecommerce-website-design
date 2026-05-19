"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Cart } from "@/components/cart"
import { ProductCard } from "@/components/product-card"
import { products } from "@/lib/data"
import { SlidersHorizontal, X } from "lucide-react"

const categories = ["All", "Dresses", "Outerwear", "Blazers", "Accessories", "Skirts", "Tops", "Bottoms"]
const sortOptions = ["Newest", "Price: Low to High", "Price: High to Low", "Best Selling"]

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [sortBy, setSortBy] = useState("Newest")
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const filteredProducts = products.filter((product) => {
    if (selectedCategory === "All") return true
    return product.category === selectedCategory
  })

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "Price: Low to High":
        return a.price - b.price
      case "Price: High to Low":
        return b.price - a.price
      default:
        return 0
    }
  })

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
            Shop
          </p>
          <h1 className="text-5xl lg:text-6xl font-light tracking-wide mb-4">
            All Products
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Discover our curated collection of luxury fashion pieces
          </p>
        </motion.div>
      </section>

      {/* Filters */}
      <section className="px-6 lg:px-12 pb-8">
        <div className="max-w-[1400px] mx-auto">
          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="lg:hidden flex items-center gap-2 text-sm tracking-[0.15em] uppercase mb-6"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </button>

          {/* Desktop Filters */}
          <div className="hidden lg:flex items-center justify-between border-b border-border pb-6">
            {/* Categories */}
            <div className="flex items-center gap-6">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`text-sm tracking-[0.1em] uppercase transition-opacity ${
                    selectedCategory === category
                      ? "opacity-100"
                      : "opacity-50 hover:opacity-100"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-sm border-none focus:outline-none cursor-pointer"
              >
                {sortOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Mobile Filters Panel */}
          {isFilterOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-b border-border pb-6 mb-6"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm tracking-[0.15em] uppercase">Categories</span>
                <button onClick={() => setIsFilterOpen(false)}>
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 text-sm border transition-colors ${
                      selectedCategory === category
                        ? "border-foreground bg-foreground text-background"
                        : "border-border"
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-transparent text-sm border border-border p-2 focus:outline-none"
                >
                  {sortOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </motion.div>
          )}

          {/* Results Count */}
          <p className="text-sm text-muted-foreground mt-6">
            {sortedProducts.length} {sortedProducts.length === 1 ? "product" : "products"}
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="px-6 lg:px-12 pb-24">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
            {sortedProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>

          {sortedProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground">No products found</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
