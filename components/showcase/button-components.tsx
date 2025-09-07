import { Button } from "@/components/ui/button"

export const buttonComponents = [
  {
    id: "button-primary",
    name: "Primary Button",
    category: "Buttons",
    description: "Main call-to-action button with enhanced primary styling and hover effects",
    tags: ["button", "primary", "cta"],
    code: `<Button className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 shadow-md hover:shadow-lg">
  Click me
</Button>`,
    preview: (
      <Button className="bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 shadow-md hover:shadow-lg">
        Click me
      </Button>
    ),
  },
  {
    id: "button-secondary",
    name: "Secondary Button",
    category: "Buttons",
    description: "Secondary button with subtle styling for less important actions",
    tags: ["button", "secondary"],
    code: `<Button variant="secondary" className="hover:bg-secondary/80 transition-all duration-200">
  Secondary
</Button>`,
    preview: (
      <Button variant="secondary" className="hover:bg-secondary/80 transition-all duration-200">
        Secondary
      </Button>
    ),
  },
  {
    id: "button-outline",
    name: "Outline Button",
    category: "Buttons",
    description: "Button with outline styling and smooth hover transitions",
    tags: ["button", "outline", "subtle"],
    code: `<Button variant="outline" className="hover:bg-accent hover:text-accent-foreground transition-all duration-200 border-2 bg-transparent">
  Outline
</Button>`,
    preview: (
      <Button
        variant="outline"
        className="hover:bg-accent hover:text-accent-foreground transition-all duration-200 border-2 bg-transparent"
      >
        Outline
      </Button>
    ),
  },
  {
    id: "button-destructive",
    name: "Destructive Button",
    category: "Buttons",
    description: "Button for dangerous actions with warning styling",
    tags: ["button", "destructive", "danger", "warning"],
    code: `<Button variant="destructive" className="hover:bg-destructive/90 transition-all duration-200 shadow-md hover:shadow-lg">
  Delete
</Button>`,
    preview: (
      <Button
        variant="destructive"
        className="hover:bg-destructive/90 transition-all duration-200 shadow-md hover:shadow-lg"
      >
        Delete
      </Button>
    ),
  },
  {
    id: "button-ghost",
    name: "Ghost Button",
    category: "Buttons",
    description: "Minimal button with subtle hover effects",
    tags: ["button", "ghost", "minimal"],
    code: `<Button variant="ghost" className="hover:bg-accent hover:text-accent-foreground transition-all duration-200">
  Ghost
</Button>`,
    preview: (
      <Button variant="ghost" className="hover:bg-accent hover:text-accent-foreground transition-all duration-200">
        Ghost
      </Button>
    ),
  },
]
