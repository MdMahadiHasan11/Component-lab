"use client"

import { Button } from "@/components/ui/button"
import { Heart, ShoppingCart } from "lucide-react"
import type { ProductActionsProps } from "./types"

export function ProductActions({ product, onAddToCart, onAddToWishlist, inStock }: ProductActionsProps) {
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
