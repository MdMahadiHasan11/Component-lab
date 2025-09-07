import { cn } from "@/lib/utils"
import type { ProductImageProps } from "./types"

export function ProductImage({ src, alt, className }: ProductImageProps) {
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
