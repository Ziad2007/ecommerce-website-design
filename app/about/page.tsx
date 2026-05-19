"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Cart } from "@/components/cart"

export default function AboutPage() {
  return (
    <main>
      <Header />
      <Cart />

      {/* Hero */}
      <section className="pt-32 pb-16 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
              Our Story
            </p>
            <h1 className="text-5xl lg:text-6xl font-light tracking-wide mb-6">
              About Veloura
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Founded on the principles of timeless elegance and sustainable luxury,
              Veloura represents a new chapter in modern fashion.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-[4/5] overflow-hidden"
            >
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1000&q=90"
                alt="Veloura atelier"
                fill
                className="object-cover"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-3xl lg:text-4xl font-light tracking-wide mb-6">
                Crafting Tomorrow&apos;s Classics
              </h2>
              <div className="space-y-6 text-muted-foreground leading-relaxed">
                <p>
                  Veloura was born from a vision to create fashion that transcends
                  trends and stands the test of time. Our journey began in a small
                  atelier, where the art of craftsmanship meets contemporary design.
                </p>
                <p>
                  Each piece in our collection tells a story of dedication, passion,
                  and an unwavering commitment to quality. We work with the finest
                  artisans and source only the most exquisite materials to bring
                  our vision to life.
                </p>
                <p>
                  Today, Veloura continues to push the boundaries of luxury fashion
                  while staying true to our founding principles: elegance, quality,
                  and sustainability.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 lg:py-32 bg-secondary px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-light tracking-wide mb-4">
              Our Values
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-12 lg:gap-16">
            {[
              {
                title: "Craftsmanship",
                description:
                  "Every stitch, every seam, every detail is executed with precision by our master artisans.",
              },
              {
                title: "Sustainability",
                description:
                  "We are committed to responsible practices, from sourcing to production to packaging.",
              },
              {
                title: "Timelessness",
                description:
                  "Our designs transcend seasons, created to be cherished for generations.",
              },
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 border border-foreground flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-light">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="text-xl tracking-wide mb-4">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Image */}
      <section className="py-24 px-6 lg:px-12">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative aspect-[21/9] overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&q=90"
              alt="Veloura team"
              fill
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <h2 className="text-white text-4xl lg:text-5xl font-light tracking-wide text-center">
                The Veloura Family
              </h2>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
