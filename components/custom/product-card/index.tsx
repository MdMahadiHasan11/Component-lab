import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { ProductCardProps } from "./types"
import { ProductImage } from "./product-image"
import { ProductInfo } from "./product-info"
import { ProductActions } from "./product-actions"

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

// Export all components and types for external use
export type { Product, ProductCardProps, ProductImageProps, ProductInfoProps, ProductActionsProps } from "./types"
export { ProductImage } from "./product-image"
export { ProductInfo } from "./product-info"
export { ProductActions } from "./product-actions"
