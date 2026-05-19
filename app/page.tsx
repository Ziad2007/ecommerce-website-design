import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { NewCollection } from "@/components/new-collection"
import { FeaturedSection } from "@/components/featured-section"
import { Categories } from "@/components/categories"
import { Testimonials } from "@/components/testimonials"
import { InstagramGallery } from "@/components/instagram-gallery"
import { Footer } from "@/components/footer"
import { Cart } from "@/components/cart"

export default function Home() {
  return (
    <main>
      <Header />
      <Cart />
      <Hero />
      <NewCollection />
      <FeaturedSection />
      <Categories />
      <Testimonials />
      <InstagramGallery />
      <Footer />
    </main>
  )
}
