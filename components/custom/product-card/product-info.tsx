import { Badge } from "@/components/ui/badge"
import { Star } from "lucide-react"
import { cn } from "@/lib/utils"
import type { ProductInfoProps } from "./types"

export function ProductInfo({
  name,
  description,
  price,
  originalPrice,
  rating,
  reviews,
  category,
  tags,
}: ProductInfoProps) {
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
