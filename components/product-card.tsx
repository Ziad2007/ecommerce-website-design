"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Heart } from "lucide-react"
import { Product } from "@/lib/store"
import { useStore } from "@/lib/store"
import { useState } from "react"

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToWishlist, removeFromWishlist, isInWishlist } = useStore()
  const [isHovered, setIsHovered] = useState(false)
  const inWishlist = isInWishlist(product.id)

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (inWishlist) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Link href={`/product/${product.id}`} className="block group">
        <div
          className="relative aspect-[3/4] overflow-hidden bg-muted mb-4"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            className={`object-cover transition-transform duration-700 ${
              isHovered ? "scale-110" : "scale-100"
            }`}
          />
          {/* Overlay */}
          <div
            className={`absolute inset-0 bg-black/20 transition-opacity duration-300 ${
              isHovered ? "opacity-100" : "opacity-0"
            }`}
          />
          {/* Wishlist Button */}
          <button
            onClick={handleWishlistClick}
            className={`absolute top-4 right-4 p-2 bg-white transition-all duration-300 ${
              isHovered || inWishlist ? "opacity-100" : "opacity-0"
            }`}
            aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
          >
            <Heart
              className={`h-5 w-5 transition-colors ${
                inWishlist ? "fill-foreground" : ""
              }`}
            />
          </button>
          {/* Quick View */}
          <div
            className={`absolute bottom-0 left-0 right-0 p-4 transition-all duration-300 ${
              isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <span className="block w-full bg-white text-center py-3 text-sm tracking-[0.15em] uppercase hover:bg-black hover:text-white transition-colors duration-300">
              Quick View
            </span>
          </div>
        </div>
        <div className="space-y-2">
          <p className="text-xs tracking-[0.15em] uppercase text-muted-foreground">
            {product.category}
          </p>
          <h3 className="text-lg tracking-wide font-light group-hover:opacity-70 transition-opacity">
            {product.name}
          </h3>
          <p className="text-base tracking-wide">
            ${product.price.toLocaleString()}
          </p>
        </div>
      </Link>
    </motion.div>
  )
}
