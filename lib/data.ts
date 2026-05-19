import { Product } from "./store"

export const products: Product[] = [
  {
    id: "1",
    name: "Silk Evening Gown",
    price: 2450,
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80",
    category: "Dresses",
    description: "An exquisite silk evening gown featuring delicate draping and a flowing silhouette. Crafted from the finest Italian silk.",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Black", "Champagne", "Burgundy"],
  },
  {
    id: "2",
    name: "Cashmere Overcoat",
    price: 3200,
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80",
    category: "Outerwear",
    description: "Luxurious cashmere overcoat with timeless design. Perfect for the modern sophisticate.",
    sizes: ["S", "M", "L", "XL"],
    colors: ["Camel", "Black", "Grey"],
  },
  {
    id: "3",
    name: "Tailored Wool Blazer",
    price: 1850,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
    category: "Blazers",
    description: "Impeccably tailored wool blazer with satin lining. A wardrobe essential for every occasion.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Navy", "Black", "Ivory"],
  },
  {
    id: "4",
    name: "Leather Handbag",
    price: 1650,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80",
    category: "Accessories",
    description: "Handcrafted leather handbag with gold-tone hardware. Timeless elegance meets modern functionality.",
    colors: ["Black", "Tan", "Burgundy"],
  },
  {
    id: "5",
    name: "Pleated Midi Skirt",
    price: 890,
    image: "https://images.unsplash.com/photo-1583496661160-fb5886a0uj5a?w=800&q=80",
    category: "Skirts",
    description: "Elegant pleated midi skirt in flowing fabric. Effortlessly sophisticated.",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Black", "Cream", "Navy"],
  },
  {
    id: "6",
    name: "Satin Blouse",
    price: 750,
    image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=800&q=80",
    category: "Tops",
    description: "Luxurious satin blouse with delicate button details. Perfect for day to night styling.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Ivory", "Black", "Blush"],
  },
  {
    id: "7",
    name: "Velvet Cocktail Dress",
    price: 1450,
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=800&q=80",
    category: "Dresses",
    description: "Sumptuous velvet cocktail dress with a figure-flattering silhouette. Perfect for special occasions.",
    sizes: ["XS", "S", "M", "L"],
    colors: ["Emerald", "Black", "Burgundy"],
  },
  {
    id: "8",
    name: "Wool Trousers",
    price: 680,
    image: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&q=80",
    category: "Bottoms",
    description: "Perfectly tailored wool trousers with a contemporary cut. Essential elegance.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: ["Black", "Grey", "Navy"],
  },
]

export const featuredProducts = products.slice(0, 4)
export const newCollection = products.slice(4, 8)

export const categories = [
  {
    name: "Dresses",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80",
    count: 48,
  },
  {
    name: "Outerwear",
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80",
    count: 24,
  },
  {
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80",
    count: 36,
  },
  {
    name: "Tops",
    image: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=800&q=80",
    count: 52,
  },
]

export const testimonials = [
  {
    id: 1,
    name: "Alexandra Chen",
    role: "Fashion Editor",
    content: "Veloura has redefined what luxury fashion means to me. The attention to detail and quality of craftsmanship is simply unmatched.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
  },
  {
    id: 2,
    name: "Sophie Laurent",
    role: "Creative Director",
    content: "Every piece from Veloura tells a story. The elegance and sophistication of their collections is truly inspiring.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  },
  {
    id: 3,
    name: "Isabella Romano",
    role: "Style Consultant",
    content: "The quality speaks for itself. Veloura understands that true luxury lies in the details.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80",
  },
]

export const instagramPosts = [
  "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&q=80",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&q=80",
  "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&q=80",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&q=80",
  "https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&q=80",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80",
]
