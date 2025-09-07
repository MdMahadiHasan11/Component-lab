"use client"

import { useState, useMemo } from "react"
import { Search, Menu, X, Code, Eye, Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

import { buttonComponents } from "@/components/showcase/button-components"
import { formComponents } from "@/components/showcase/form-components"
import { navigationComponents } from "@/components/showcase/navigation-components"
import { layoutComponents } from "@/components/showcase/layout-components"
import { customComponents } from "@/components/showcase/custom-components"
import { authComponents, UnifiedAuthPage } from "@/components/showcase/auth-components"

export function ComponentLibrary() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All Components")
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  const unifiedAuthComponent = {
    id: "unified-auth-page",
    name: "Complete Auth Page",
    description: "Comprehensive authentication page with multiple form styles and interactive tabs",
    category: "Authentication",
    tags: ["auth", "signin", "signup", "forms", "complete", "unified"],
    preview: <UnifiedAuthPage />,
    code: `"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import FloatingInput from "@/components/ui/floating-input";
import { Eye, EyeOff, Mail, Lock, User } from 'lucide-react';
import { useState } from "react";

export const UnifiedAuthPage = () => {
  const [activeTab, setActiveTab] = useState("signin");

  const tabs = [
    { id: "signin", label: "Sign In", component: <StaticSigninForm /> },
    { id: "signup", label: "Sign Up", component: <StaticSignupForm /> },
    { id: "icon-login", label: "Icon Login", component: <IconLoginForm /> },
    { id: "minimal", label: "Minimal", component: <MinimalSignupForm /> },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-gradient-to-br from-blue-50 to-indigo-100 rounded-xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Authentication Components</h1>
        <p className="text-gray-600">Complete collection of signin and signup forms</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex justify-center mb-8">
        <div className="bg-white rounded-lg p-1 shadow-sm border">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={\`px-4 py-2 rounded-md text-sm font-medium transition-all \${
                activeTab === tab.id
                  ? "bg-blue-500 text-white shadow-sm"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }\`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Active Form Display */}
      <div className="flex justify-center">
        <div className="w-full max-w-md">
          {tabs.find((tab) => tab.id === activeTab)?.component}
        </div>
      </div>
    </div>
  );
};`,
  }

  const components = [
    unifiedAuthComponent,
    ...buttonComponents,
    ...formComponents,
    ...navigationComponents,
    ...layoutComponents,
    ...customComponents,
    ...authComponents,
  ]

  const categories = useMemo(() => {
    const categoryMap = new Map<string, number>()

    components.forEach((component) => {
      categoryMap.set(component.category, (categoryMap.get(component.category) || 0) + 1)
    })

    const allCategories = [
      { name: "All Components", count: components.length },
      ...Array.from(categoryMap.entries()).map(([name, count]) => ({ name, count })),
    ]

    return allCategories
  }, [])

  const filteredComponents = useMemo(() => {
    let filtered = components

    // Filter by category
    if (selectedCategory !== "All Components") {
      filtered = filtered.filter((component) => component.category === selectedCategory)
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(
        (component) =>
          component.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          component.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          component.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())),
      )
    }

    return filtered
  }, [selectedCategory, searchQuery])

  const copyToClipboard = async (code: string, id: string) => {
    try {
      await navigator.clipboard.writeText(code)
      setCopiedCode(id)
      setTimeout(() => setCopiedCode(null), 2000)
    } catch (err) {
      console.error("Failed to copy code:", err)
    }
  }

  const handleCategorySelect = (categoryName: string) => {
    setSelectedCategory(categoryName)
    setSidebarOpen(false)
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden hover:bg-accent"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              ComponentLib
            </h1>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <a
              href="#"
              className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200"
            >
              Components
            </a>
            <a
              href="#"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              Guides
            </a>
            <a
              href="#"
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors duration-200"
            >
              API
            </a>
          </nav>
        </div>
      </header>

      <div className="flex">
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-64 transform bg-sidebar border-r shadow-lg transition-transform duration-200 ease-in-out md:relative md:translate-x-0 md:shadow-none ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="flex h-full flex-col">
            <div className="p-4 pt-20 md:pt-4">
              <div className="relative mb-4 group">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors duration-200" />
                <Input
                  placeholder="Search components..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-background focus:ring-2 focus:ring-primary/20 transition-all duration-200"
                />
              </div>

              <nav className="space-y-1">
                <div className="mb-3">
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3 py-2">
                    Categories
                  </h3>
                </div>
                {categories.map((category) => (
                  <button
                    key={category.name}
                    onClick={() => handleCategorySelect(category.name)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                      selectedCategory === category.name
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground"
                    }`}
                  >
                    {category.name}
                    <Badge
                      variant={selectedCategory === category.name ? "secondary" : "outline"}
                      className="text-xs font-medium"
                    >
                      {category.count}
                    </Badge>
                  </button>
                ))}
              </nav>

              {(selectedCategory !== "All Components" || searchQuery) && (
                <div className="mt-6 pt-4 border-t">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setSelectedCategory("All Components")
                      setSearchQuery("")
                    }}
                    className="w-full text-xs hover:bg-accent"
                  >
                    Clear Filters
                  </Button>
                </div>
              )}
            </div>
          </div>
        </aside>

        {sidebarOpen && (
          <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        <main className="flex-1 p-6 bg-gradient-to-br from-background to-muted/20">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  {selectedCategory === "All Components" ? "Component Library" : selectedCategory}
                </h2>
                <Badge variant="outline" className="text-sm font-medium shadow-sm">
                  {filteredComponents.length} component{filteredComponents.length !== 1 ? "s" : ""}
                </Badge>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                আপনার প্রজেক্টের জন্য ready-to-use components এর enhanced collection। Copy করুন এবং আপনার কোডে ব্যবহার করুন।
              </p>

              {(selectedCategory !== "All Components" || searchQuery) && (
                <div className="flex items-center gap-2 mt-4 p-3 bg-muted/50 rounded-lg border">
                  <span className="text-sm text-muted-foreground font-medium">Active filters:</span>
                  {selectedCategory !== "All Components" && (
                    <Badge variant="secondary" className="text-xs font-medium">
                      Category: {selectedCategory}
                    </Badge>
                  )}
                  {searchQuery && (
                    <Badge variant="secondary" className="text-xs font-medium">
                      Search: "{searchQuery}"
                    </Badge>
                  )}
                </div>
              )}
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredComponents.map((component) => (
                <Card
                  key={component.id}
                  className="group hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20"
                >
                  <CardHeader className="pb-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg group-hover:text-primary transition-colors duration-200">
                          {component.name}
                        </CardTitle>
                        <CardDescription className="mt-1 leading-relaxed">{component.description}</CardDescription>
                      </div>
                      <Badge variant="outline" className="text-xs font-medium shadow-sm">
                        {component.category}
                      </Badge>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <div className="rounded-lg border-2 bg-gradient-to-br from-muted/30 to-muted/10 p-4 flex items-center justify-center min-h-[100px] hover:border-primary/20 transition-colors duration-200">
                      {component.preview}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {component.tags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-xs font-medium">
                          {tag}
                        </Badge>
                      ))}
                    </div>

                    <Tabs defaultValue="preview" className="w-full">
                      <TabsList className="grid w-full grid-cols-2 bg-muted/50 p-1">
                        <TabsTrigger value="preview" className="text-xs transition-all duration-200">
                          <Eye className="h-3 w-3 mr-1" />
                          Preview
                        </TabsTrigger>
                        <TabsTrigger value="code" className="text-xs transition-all duration-200">
                          <Code className="h-3 w-3 mr-1" />
                          Code
                        </TabsTrigger>
                      </TabsList>

                      <TabsContent value="preview" className="mt-3">
                        <div className="rounded-lg border-2 bg-gradient-to-br from-muted/30 to-muted/10 p-4 flex items-center justify-center min-h-[80px]">
                          {component.preview}
                        </div>
                      </TabsContent>

                      <TabsContent value="code" className="mt-3">
                        <div className="relative group/code">
                          <pre className="rounded-lg bg-muted/80 p-4 text-xs overflow-x-auto border">
                            <code className="font-mono text-muted-foreground">{component.code}</code>
                          </pre>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="absolute top-2 right-2 h-7 w-7 p-0 opacity-0 group-hover/code:opacity-100 transition-opacity duration-200 hover:bg-background"
                            onClick={() => copyToClipboard(component.code, component.id)}
                          >
                            {copiedCode === component.id ? (
                              <Check className="h-3 w-3 text-green-500" />
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                          </Button>
                        </div>
                      </TabsContent>
                    </Tabs>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredComponents.length === 0 && (
              <div className="text-center py-16 bg-muted/20 rounded-xl border-2 border-dashed">
                <p className="text-muted-foreground mb-4 text-lg">কোন component পাওয়া যায়নি "{searchQuery}" এর জন্য।</p>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedCategory("All Components")
                  }}
                  className="hover:bg-accent transition-colors duration-200"
                >
                  সব components দেখুন
                </Button>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
