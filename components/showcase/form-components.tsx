import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export const formComponents = [
  {
    id: "input-search",
    name: "Search Input",
    category: "Forms",
    description: "Enhanced search input with icon and focus states",
    tags: ["input", "search", "form"],
    code: `<div className="relative group">
  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
  <Input 
    placeholder="Search components..." 
    className="pl-10 focus:ring-2 focus:ring-primary/20 transition-all duration-200"
  />
</div>`,
    preview: (
      <div className="relative w-full max-w-sm group">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
        <Input
          placeholder="Search components..."
          className="pl-10 focus:ring-2 focus:ring-primary/20 transition-all duration-200"
        />
      </div>
    ),
  },
  {
    id: "input-email",
    name: "Email Input",
    category: "Forms",
    description: "Email input with validation styling and enhanced focus states",
    tags: ["input", "email", "form", "validation"],
    code: `<Input 
  type="email" 
  placeholder="Enter your email"
  className="w-full focus:ring-2 focus:ring-primary/20 transition-all duration-200 hover:border-primary/50"
/>`,
    preview: (
      <Input
        type="email"
        placeholder="Enter your email"
        className="w-full max-w-sm focus:ring-2 focus:ring-primary/20 transition-all duration-200 hover:border-primary/50"
      />
    ),
  },
  {
    id: "input-password",
    name: "Password Input",
    category: "Forms",
    description: "Secure password input with enhanced styling",
    tags: ["input", "password", "form", "security"],
    code: `<Input 
  type="password" 
  placeholder="Enter password"
  className="w-full focus:ring-2 focus:ring-primary/20 transition-all duration-200 hover:border-primary/50"
/>`,
    preview: (
      <Input
        type="password"
        placeholder="Enter password"
        className="w-full max-w-sm focus:ring-2 focus:ring-primary/20 transition-all duration-200 hover:border-primary/50"
      />
    ),
  },
  {
    id: "textarea-basic",
    name: "Enhanced Textarea",
    category: "Forms",
    description: "Multi-line text input with improved styling and focus states",
    tags: ["textarea", "form", "multiline"],
    code: `<textarea 
  className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 hover:border-primary/50 resize-none"
  placeholder="Type your message here..."
  rows={4}
/>`,
    preview: (
      <textarea
        className="flex min-h-[80px] w-full max-w-sm rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-200 hover:border-primary/50 resize-none"
        placeholder="Type your message here..."
        rows={4}
      />
    ),
  },
  {
    id: "input-with-label",
    name: "Input with Label",
    category: "Forms",
    description: "Input field with floating label animation",
    tags: ["input", "label", "form", "animated"],
    code: `<div className="relative">
  <Input 
    id="floating-input"
    placeholder=" "
    className="peer w-full pt-6 pb-2 focus:ring-2 focus:ring-primary/20 transition-all duration-200"
  />
  <label 
    htmlFor="floating-input"
    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-all duration-200 peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
  >
    Full Name
  </label>
</div>`,
    preview: (
      <div className="relative w-full max-w-sm">
        <Input
          id="floating-input"
          placeholder=" "
          className="peer w-full pt-6 pb-2 focus:ring-2 focus:ring-primary/20 transition-all duration-200"
        />
        <label
          htmlFor="floating-input"
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground transition-all duration-200 peer-placeholder-shown:top-1/2 peer-placeholder-shown:text-base peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs"
        >
          Full Name
        </label>
      </div>
    ),
  },
]
