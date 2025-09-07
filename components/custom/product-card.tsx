"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Heart, ShoppingCart } from "lucide-react"
import { cn } from "@/lib/utils"

// Types for the ProductCard component system
export interface Product {
  id: string
  name: string
  description: string
  price: number
  originalPrice?: number
  image: string
  category: string
  rating: number
  reviews: number
  inStock: boolean
  tags?: string[]
}

export interface ProductCardProps {
  product: Product
  onAddToCart?: (product: Product) => void
  onAddToWishlist?: (product: Product) => void
  className?: string
}

// Sub-component: ProductImage
function ProductImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={cn("relative overflow-hidden rounded-t-lg", className)}>
      <img
        src={src || "/placeholder.svg"}
        alt={alt}
        className="h-48 w-full object-cover transition-transform duration-300 hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
    </div>
  )
}

// Sub-component: ProductInfo
function ProductInfo({
  name,
  description,
  price,
  originalPrice,
  rating,
  reviews,
  category,
  tags,
}: {
  name: string
  description: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  category: string
  tags?: string[]
}) {
  return (
    <div className="space-y-3">
      {/* Category and Tags */}
      <div className="flex items-center gap-2 flex-wrap">
        <Badge variant="secondary" className="text-xs">
          {category}
        </Badge>
        {tags?.map((tag) => (
          <Badge key={tag} variant="outline" className="text-xs">
            {tag}
          </Badge>
        ))}
      </div>

      {/* Product Name */}
      <h3 className="font-semibold text-lg leading-tight line-clamp-2">{name}</h3>

      {/* Description */}
      <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>

      {/* Rating */}
      <div className="flex items-center gap-2">
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={cn("h-4 w-4", i < Math.floor(rating) ? "fill-yellow-400 text-yellow-400" : "text-gray-300")}
            />
          ))}
        </div>
        <span className="text-sm text-muted-foreground">
          {rating} ({reviews} reviews)
        </span>
      </div>

      {/* Price */}
      <div className="flex items-center gap-2">
        <span className="text-xl font-bold text-primary">৳{price.toLocaleString()}</span>
        {originalPrice && (
          <span className="text-sm text-muted-foreground line-through">৳{originalPrice.toLocaleString()}</span>
        )}
        {originalPrice && (
          <Badge variant="destructive" className="text-xs">
            {Math.round(((originalPrice - price) / originalPrice) * 100)}% OFF
          </Badge>
        )}
      </div>
    </div>
  )
}

// Sub-component: ProductActions
function ProductActions({
  product,
  onAddToCart,
  onAddToWishlist,
  inStock,
}: {
  product: Product
  onAddToCart?: (product: Product) => void
  onAddToWishlist?: (product: Product) => void
  inStock: boolean
}) {
  return (
    <div className="flex gap-2">
      <Button onClick={() => onAddToCart?.(product)} disabled={!inStock} className="flex-1" size="sm">
        <ShoppingCart className="h-4 w-4 mr-2" />
        {inStock ? "Add to Cart" : "Out of Stock"}
      </Button>
      <Button onClick={() => onAddToWishlist?.(product)} variant="outline" size="sm">
        <Heart className="h-4 w-4" />
      </Button>
    </div>
  )
}

// Main ProductCard component that combines all sub-components
export function ProductCard({ product, onAddToCart, onAddToWishlist, className }: ProductCardProps) {
  return (
    <Card className={cn("overflow-hidden hover:shadow-lg transition-shadow", className)}>
      <ProductImage src={product.image} alt={product.name} />
      <CardContent className="p-4 space-y-4">
        <ProductInfo
          name={product.name}
          description={product.description}
          price={product.price}
          originalPrice={product.originalPrice}
          rating={product.rating}
          reviews={product.reviews}
          category={product.category}
          tags={product.tags}
        />
        <ProductActions
          product={product}
          onAddToCart={onAddToCart}
          onAddToWishlist={onAddToWishlist}
          inStock={product.inStock}
        />
      </CardContent>
    </Card>
  )
}
