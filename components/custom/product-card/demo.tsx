import { ProductCard } from "./index"
import type { Product } from "./types"

const sampleProducts: Product[] = [
  {
    id: "1",
    name: "Premium Wireless Headphones",
    description: "High-quality wireless headphones with noise cancellation and 30-hour battery life.",
    price: 8500,
    originalPrice: 12000,
    image: "/wireless-headphones.png",
    category: "Electronics",
    rating: 4.5,
    reviews: 128,
    inStock: true,
    tags: ["Wireless", "Noise Cancelling"],
  },
  {
    id: "2",
    name: "Smart Fitness Watch",
    description: "Track your fitness goals with this advanced smartwatch featuring heart rate monitoring.",
    price: 15000,
    image: "/fitness-smartwatch.png",
    category: "Wearables",
    rating: 4.2,
    reviews: 89,
    inStock: false,
    tags: ["Fitness", "Smart"],
  },
]

export function ProductCardDemo() {
  const handleAddToCart = (product: Product) => {
    console.log("Added to cart:", product.name)
  }

  const handleAddToWishlist = (product: Product) => {
    console.log("Added to wishlist:", product.name)
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {sampleProducts.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onAddToCart={handleAddToCart}
          onAddToWishlist={handleAddToWishlist}
        />
      ))}
    </div>
  )
}
