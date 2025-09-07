import { ProductCard } from "@/components/custom/product-card"

export const customComponents = [
  {
    id: "product-card",
    name: "Product Card",
    category: "Custom Components",
    description: "Complex multi-component product card with enhanced styling and interactions",
    tags: ["product", "ecommerce", "complex", "custom"],
    code: `// Import the component
import { ProductCard } from "@/components/custom/product-card"

// Use the component
<ProductCard
  product={{
    id: "1",
    name: "Premium Wireless Headphones",
    description: "High-quality wireless headphones with noise cancellation.",
    price: 8500,
    originalPrice: 12000,
    image: "/placeholder.svg",
    category: "Electronics",
    rating: 4.5,
    reviews: 128,
    inStock: true,
    tags: ["Wireless", "Noise Cancelling"]
  }}
  onAddToCart={(product) => console.log("Added:", product.name)}
  onAddToWishlist={(product) => console.log("Wishlist:", product.name)}
/>`,
    preview: (
      <div className="w-full max-w-sm">
        <ProductCard
          product={{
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
          }}
          onAddToCart={(product) => console.log("Added to cart:", product.name)}
          onAddToWishlist={(product) => console.log("Added to wishlist:", product.name)}
        />
      </div>
    ),
  },
]
