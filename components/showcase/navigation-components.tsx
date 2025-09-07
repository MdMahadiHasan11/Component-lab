import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export const navigationComponents = [
  {
    id: "nav-breadcrumb",
    name: "Breadcrumb Navigation",
    category: "Navigation",
    description: "Enhanced breadcrumb navigation with hover effects and smooth transitions",
    tags: ["navigation", "breadcrumb", "hierarchy"],
    code: `<nav className="flex" aria-label="Breadcrumb">
  <ol className="inline-flex items-center space-x-1 md:space-x-3">
    <li className="inline-flex items-center">
      <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200">
        Home
      </a>
    </li>
    <li>
      <div className="flex items-center">
        <span className="mx-2 text-muted-foreground">/</span>
        <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200">
          Components
        </a>
      </div>
    </li>
    <li>
      <div className="flex items-center">
        <span className="mx-2 text-muted-foreground">/</span>
        <span className="text-sm font-medium text-foreground">Navigation</span>
      </div>
    </li>
  </ol>
</nav>`,
    preview: (
      <nav className="flex" aria-label="Breadcrumb">
        <ol className="inline-flex items-center space-x-1 md:space-x-3">
          <li className="inline-flex items-center">
            <a
              href="#"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              Home
            </a>
          </li>
          <li>
            <div className="flex items-center">
              <span className="mx-2 text-muted-foreground">/</span>
              <a
                href="#"
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200"
              >
                Components
              </a>
            </div>
          </li>
          <li>
            <div className="flex items-center">
              <span className="mx-2 text-muted-foreground">/</span>
              <span className="text-sm font-medium text-foreground">Navigation</span>
            </div>
          </li>
        </ol>
      </nav>
    ),
  },
  {
    id: "nav-tabs",
    name: "Enhanced Tab Navigation",
    category: "Navigation",
    description: "Tab navigation with smooth animations and improved styling",
    tags: ["navigation", "tabs", "switching"],
    code: `<Tabs defaultValue="tab1" className="w-full">
  <TabsList className="grid w-full grid-cols-3 bg-muted/50 p-1 rounded-lg">
    <TabsTrigger value="tab1" className="transition-all duration-200 data-[state=active]:bg-background data-[state=active]:shadow-sm">
      Tab 1
    </TabsTrigger>
    <TabsTrigger value="tab2" className="transition-all duration-200 data-[state=active]:bg-background data-[state=active]:shadow-sm">
      Tab 2
    </TabsTrigger>
    <TabsTrigger value="tab3" className="transition-all duration-200 data-[state=active]:bg-background data-[state=active]:shadow-sm">
      Tab 3
    </TabsTrigger>
  </TabsList>
  <TabsContent value="tab1" className="mt-4 p-4 rounded-md border bg-card">
    Content for Tab 1
  </TabsContent>
  <TabsContent value="tab2" className="mt-4 p-4 rounded-md border bg-card">
    Content for Tab 2
  </TabsContent>
  <TabsContent value="tab3" className="mt-4 p-4 rounded-md border bg-card">
    Content for Tab 3
  </TabsContent>
</Tabs>`,
    preview: (
      <Tabs defaultValue="tab1" className="w-full max-w-sm">
        <TabsList className="grid w-full grid-cols-3 bg-muted/50 p-1 rounded-lg">
          <TabsTrigger
            value="tab1"
            className="transition-all duration-200 data-[state=active]:bg-background data-[state=active]:shadow-sm text-xs"
          >
            Tab 1
          </TabsTrigger>
          <TabsTrigger
            value="tab2"
            className="transition-all duration-200 data-[state=active]:bg-background data-[state=active]:shadow-sm text-xs"
          >
            Tab 2
          </TabsTrigger>
          <TabsTrigger
            value="tab3"
            className="transition-all duration-200 data-[state=active]:bg-background data-[state=active]:shadow-sm text-xs"
          >
            Tab 3
          </TabsTrigger>
        </TabsList>
        <TabsContent value="tab1" className="mt-2 p-3 rounded-md border bg-card text-xs">
          Content for Tab 1
        </TabsContent>
        <TabsContent value="tab2" className="mt-2 p-3 rounded-md border bg-card text-xs">
          Content for Tab 2
        </TabsContent>
        <TabsContent value="tab3" className="mt-2 p-3 rounded-md border bg-card text-xs">
          Content for Tab 3
        </TabsContent>
      </Tabs>
    ),
  },
  {
    id: "nav-pills",
    name: "Pill Navigation",
    category: "Navigation",
    description: "Modern pill-style navigation with active states",
    tags: ["navigation", "pills", "modern"],
    code: `<nav className="flex space-x-1 bg-muted/50 p-1 rounded-lg">
  <a href="#" className="px-3 py-2 text-sm font-medium rounded-md bg-background text-foreground shadow-sm transition-all duration-200">
    Active
  </a>
  <a href="#" className="px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:text-foreground hover:bg-background/50 transition-all duration-200">
    Link 1
  </a>
  <a href="#" className="px-3 py-2 text-sm font-medium rounded-md text-muted-foreground hover:text-foreground hover:bg-background/50 transition-all duration-200">
    Link 2
  </a>
</nav>`,
    preview: (
      <nav className="flex space-x-1 bg-muted/50 p-1 rounded-lg">
        <a
          href="#"
          className="px-2 py-1 text-xs font-medium rounded-md bg-background text-foreground shadow-sm transition-all duration-200"
        >
          Active
        </a>
        <a
          href="#"
          className="px-2 py-1 text-xs font-medium rounded-md text-muted-foreground hover:text-foreground hover:bg-background/50 transition-all duration-200"
        >
          Link 1
        </a>
        <a
          href="#"
          className="px-2 py-1 text-xs font-medium rounded-md text-muted-foreground hover:text-foreground hover:bg-background/50 transition-all duration-200"
        >
          Link 2
        </a>
      </nav>
    ),
  },
]
