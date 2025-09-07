import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const layoutComponents = [
  {
    id: "card-basic",
    name: "Enhanced Basic Card",
    category: "Layout",
    description: "Card component with improved shadows and hover effects",
    tags: ["card", "layout", "container"],
    code: `<Card className="hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
  <CardHeader>
    <CardTitle className="text-lg font-semibold">Card Title</CardTitle>
    <CardDescription className="text-muted-foreground">
      Enhanced card description with better typography
    </CardDescription>
  </CardHeader>
  <CardContent>
    <p className="text-sm leading-relaxed">
      Card content with improved spacing and readability.
    </p>
  </CardContent>
</Card>`,
    preview: (
      <Card className="w-full max-w-sm hover:shadow-lg transition-all duration-300 border-2 hover:border-primary/20">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Card Title</CardTitle>
          <CardDescription className="text-muted-foreground">Enhanced card description</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed">Card content with improved spacing.</p>
        </CardContent>
      </Card>
    ),
  },
  {
    id: "card-with-image",
    name: "Enhanced Image Card",
    category: "Layout",
    description: "Card with image header and smooth hover animations",
    tags: ["card", "layout", "image", "media"],
    code: `<Card className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
  <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 overflow-hidden">
    <img 
      src="/placeholder.svg" 
      alt="Card image" 
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
    />
  </div>
  <CardHeader>
    <CardTitle className="text-lg font-semibold group-hover:text-primary transition-colors">
      Image Card
    </CardTitle>
    <CardDescription>Card with enhanced image and animations</CardDescription>
  </CardHeader>
  <CardContent>
    <p className="text-sm leading-relaxed">
      This card includes smooth hover effects and improved visual hierarchy.
    </p>
  </CardContent>
</Card>`,
    preview: (
      <Card className="w-full max-w-sm overflow-hidden hover:shadow-xl transition-all duration-300 group">
        <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 overflow-hidden">
          <img
            src="/placeholder.svg?height=120&width=200"
            alt="Card image"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <CardHeader>
          <CardTitle className="text-lg font-semibold group-hover:text-primary transition-colors">Image Card</CardTitle>
          <CardDescription>Enhanced with animations</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm leading-relaxed">Smooth hover effects and improved hierarchy.</p>
        </CardContent>
      </Card>
    ),
  },
  {
    id: "grid-layout",
    name: "Enhanced Grid Layout",
    category: "Layout",
    description: "Responsive grid with improved spacing and hover effects",
    tags: ["grid", "layout", "responsive", "organization"],
    code: `<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-6 rounded-lg border-2 border-primary/20 hover:border-primary/40 hover:shadow-md transition-all duration-200 group">
    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">Item 1</h3>
    <p className="text-sm text-muted-foreground mt-1">Enhanced grid item</p>
  </div>
  <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 p-6 rounded-lg border-2 border-secondary/20 hover:border-secondary/40 hover:shadow-md transition-all duration-200 group">
    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">Item 2</h3>
    <p className="text-sm text-muted-foreground mt-1">Enhanced grid item</p>
  </div>
  <div className="bg-gradient-to-br from-accent/10 to-accent/5 p-6 rounded-lg border-2 border-accent/20 hover:border-accent/40 hover:shadow-md transition-all duration-200 group">
    <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">Item 3</h3>
    <p className="text-sm text-muted-foreground mt-1">Enhanced grid item</p>
  </div>
</div>`,
    preview: (
      <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
        <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-3 rounded-lg border-2 border-primary/20 hover:border-primary/40 hover:shadow-md transition-all duration-200 group">
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors text-xs">Item 1</h3>
          <p className="text-xs text-muted-foreground mt-1">Enhanced</p>
        </div>
        <div className="bg-gradient-to-br from-secondary/10 to-secondary/5 p-3 rounded-lg border-2 border-secondary/20 hover:border-secondary/40 hover:shadow-md transition-all duration-200 group">
          <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors text-xs">Item 2</h3>
          <p className="text-xs text-muted-foreground mt-1">Enhanced</p>
        </div>
      </div>
    ),
  },
  {
    id: "flex-layout",
    name: "Flexible Layout",
    category: "Layout",
    description: "Flexible layout with responsive design and modern styling",
    tags: ["flex", "layout", "responsive", "modern"],
    code: `<div className="flex flex-col md:flex-row gap-6 p-6 bg-gradient-to-r from-background to-muted/20 rounded-xl border">
  <div className="flex-1 space-y-4">
    <h2 className="text-xl font-bold text-foreground">Main Content</h2>
    <p className="text-muted-foreground leading-relaxed">
      This is a flexible layout that adapts to different screen sizes with enhanced styling.
    </p>
  </div>
  <div className="w-full md:w-64 bg-card p-4 rounded-lg border shadow-sm">
    <h3 className="font-semibold text-foreground mb-2">Sidebar</h3>
    <p className="text-sm text-muted-foreground">
      Responsive sidebar content with modern card styling.
    </p>
  </div>
</div>`,
    preview: (
      <div className="flex flex-col gap-3 p-4 bg-gradient-to-r from-background to-muted/20 rounded-xl border w-full max-w-sm">
        <div className="space-y-2">
          <h2 className="text-sm font-bold text-foreground">Main Content</h2>
          <p className="text-xs text-muted-foreground leading-relaxed">Flexible layout with enhanced styling.</p>
        </div>
        <div className="bg-card p-3 rounded-lg border shadow-sm">
          <h3 className="font-semibold text-foreground text-xs mb-1">Sidebar</h3>
          <p className="text-xs text-muted-foreground">Responsive sidebar content.</p>
        </div>
      </div>
    ),
  },
]
