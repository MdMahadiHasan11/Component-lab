"use client"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import FloatingInput from "@/components/ui/floating-input"
import { Eye, EyeOff, Mail, Lock, User } from "lucide-react"
import { useState } from "react"

// Static Signin Form Component
export const StaticSigninForm = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white rounded-lg border shadow-sm">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
        <p className="text-gray-600 mt-2">Please sign in to your account</p>
      </div>

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div>
          <FloatingInput
            label="Email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
          />
        </div>

        <div className="relative">
          <FloatingInput
            label="Password"
            name="password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            clx="pr-12"
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff className="h-4 w-4 text-gray-500" /> : <Eye className="h-4 w-4 text-gray-500" />}
          </Button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Checkbox id="remember" />
            <Label htmlFor="remember" className="text-sm text-gray-600">
              Remember me
            </Label>
          </div>
          <Button variant="link" className="text-sm text-orange-500 hover:underline p-0">
            Forgot password?
          </Button>
        </div>

        <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white h-12">Sign In</Button>

        <p className="text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <Button variant="link" className="text-orange-500 hover:underline p-0">
            Sign up
          </Button>
        </p>
      </form>
    </div>
  )
}

// Static Signup Form Component
export const StaticSignupForm = () => {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    termsAccepted: false,
  })

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white rounded-lg border shadow-sm">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Create Account</h2>
        <p className="text-gray-600 mt-2">Join us and start your journey</p>
      </div>

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-2 gap-4">
          <FloatingInput
            label="First Name"
            name="firstName"
            type="text"
            value={formData.firstName}
            onChange={(e) => handleInputChange("firstName", e.target.value)}
            placeholder="Enter first name"
          />
          <FloatingInput
            label="Last Name"
            name="lastName"
            type="text"
            value={formData.lastName}
            onChange={(e) => handleInputChange("lastName", e.target.value)}
            placeholder="Enter last name"
          />
        </div>

        <FloatingInput
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={(e) => handleInputChange("email", e.target.value)}
          placeholder="Enter your email"
        />

        <FloatingInput
          label="Phone"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={(e) => handleInputChange("phone", e.target.value)}
          placeholder="Enter phone number"
        />

        <div className="relative">
          <FloatingInput
            label="Password"
            name="password"
            type={showPassword ? "text" : "password"}
            value={formData.password}
            onChange={(e) => handleInputChange("password", e.target.value)}
            placeholder="Create a password"
            clx="pr-12"
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff className="h-4 w-4 text-gray-500" /> : <Eye className="h-4 w-4 text-gray-500" />}
          </Button>
        </div>

        <div className="flex items-start space-x-3">
          <Checkbox
            id="terms"
            checked={formData.termsAccepted}
            onCheckedChange={(checked) => handleInputChange("termsAccepted", checked as boolean)}
            className="mt-1"
          />
          <Label htmlFor="terms" className="text-sm text-gray-600 leading-relaxed">
            I agree to the{" "}
            <Button variant="link" className="text-orange-500 hover:underline p-0 h-auto">
              Terms and Conditions
            </Button>{" "}
            and{" "}
            <Button variant="link" className="text-orange-500 hover:underline p-0 h-auto">
              Privacy Policy
            </Button>
          </Label>
        </div>

        <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white h-12">
          Create Account
        </Button>

        <p className="text-center text-sm text-gray-600">
          Already have an account?{" "}
          <Button variant="link" className="text-orange-500 hover:underline p-0">
            Sign in
          </Button>
        </p>
      </form>
    </div>
  )
}

// Login Card with Icon Inputs
export const IconLoginForm = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="w-full max-w-sm mx-auto p-6 bg-white rounded-xl shadow-lg border">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <User className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-xl font-bold text-gray-900">Login</h2>
      </div>

      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-10 h-12 border-gray-300 focus:border-blue-500"
          />
        </div>

        <div className="relative">
          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pl-10 pr-10 h-12 border-gray-300 focus:border-blue-500"
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-0 top-0 h-full px-3"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff className="h-4 w-4 text-gray-400" /> : <Eye className="h-4 w-4 text-gray-400" />}
          </Button>
        </div>

        <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white h-12">
          Sign In
        </Button>
      </form>
    </div>
  )
}

// Minimal Signup Form
export const MinimalSignupForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  })

  return (
    <div className="w-full max-w-sm mx-auto p-8 bg-gray-50 rounded-2xl">
      <h2 className="text-2xl font-bold text-center mb-8 text-gray-900">Join Us</h2>

      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        <div>
          <Input
            type="text"
            placeholder="Full Name"
            value={formData.name}
            onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
            className="h-12 bg-white border-0 shadow-sm focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <Input
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
            className="h-12 bg-white border-0 shadow-sm focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <Input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) => setFormData((prev) => ({ ...prev, password: e.target.value }))}
            className="h-12 bg-white border-0 shadow-sm focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <Button className="w-full h-12 bg-black hover:bg-gray-800 text-white rounded-xl">Get Started</Button>

        <p className="text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Button variant="link" className="text-blue-600 hover:underline p-0">
            Sign in
          </Button>
        </p>
      </form>
    </div>
  )
}

// Unified Auth Page Component
export const UnifiedAuthPage = () => {
  const [activeTab, setActiveTab] = useState("signin")

  const tabs = [
    { id: "signin", label: "Sign In", component: <StaticSigninForm /> },
    { id: "signup", label: "Sign Up", component: <StaticSignupForm /> },
    { id: "icon-login", label: "Icon Login", component: <IconLoginForm /> },
    { id: "minimal", label: "Minimal", component: <MinimalSignupForm /> },
  ]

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
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-blue-500 text-white shadow-sm"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Active Form Display */}
      <div className="flex justify-center">
        <div className="w-full max-w-md">{tabs.find((tab) => tab.id === activeTab)?.component}</div>
      </div>

      {/* Features Grid */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <User className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Floating Labels</h3>
          <p className="text-sm text-gray-600">Smooth animated labels</p>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Eye className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Password Toggle</h3>
          <p className="text-sm text-gray-600">Show/hide functionality</p>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Mail className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Icon Inputs</h3>
          <p className="text-sm text-gray-600">Visual input indicators</p>
        </div>

        <div className="bg-white p-4 rounded-lg shadow-sm border text-center">
          <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
            <Lock className="w-6 h-6 text-orange-600" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Form Validation</h3>
          <p className="text-sm text-gray-600">Built-in validation styles</p>
        </div>
      </div>
    </div>
  )
}

// Sliding Signin/Signup Component
export const SlidingAuthForm = () => {
  const [isSignUp, setIsSignUp] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [signinData, setSigninData] = useState({ email: "", password: "" })
  const [signupData, setSignupData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    termsAccepted: false,
  })

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Toggle Header */}
      <div className="relative bg-gradient-to-r from-orange-500 to-orange-600 p-1">
        <div className="flex relative">
          <button
            onClick={() => setIsSignUp(false)}
            className={`flex-1 py-3 text-center font-medium transition-all duration-300 ${
              !isSignUp ? "text-white" : "text-orange-200"
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setIsSignUp(true)}
            className={`flex-1 py-3 text-center font-medium transition-all duration-300 ${
              isSignUp ? "text-white" : "text-orange-200"
            }`}
          >
            Sign Up
          </button>
          {/* Sliding indicator */}
          <div
            className={`absolute bottom-0 left-0 h-1 bg-white transition-all duration-300 ease-in-out ${
              isSignUp ? "translate-x-full" : "translate-x-0"
            }`}
            style={{ width: "50%" }}
          />
        </div>
      </div>

      {/* Forms Container */}
      <div className="relative overflow-hidden">
        <div
          className={`flex transition-transform duration-500 ease-in-out ${
            isSignUp ? "-translate-x-full" : "translate-x-0"
          }`}
          style={{ width: "200%" }}
        >
          {/* Sign In Form */}
          <div className="w-1/2 p-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
              <p className="text-gray-600 mt-2">Please sign in to your account</p>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <FloatingInput
                label="Email"
                name="email"
                type="email"
                value={signinData.email}
                onChange={(e) => setSigninData((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="Enter your email"
              />

              <div className="relative">
                <FloatingInput
                  label="Password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={signinData.password}
                  onChange={(e) => setSigninData((prev) => ({ ...prev, password: e.target.value }))}
                  placeholder="Enter your password"
                  clx="pr-12"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-500" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-500" />
                  )}
                </Button>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox id="remember" />
                  <Label htmlFor="remember" className="text-sm text-gray-600">
                    Remember me
                  </Label>
                </div>
                <Button variant="link" className="text-sm text-orange-500 hover:underline p-0">
                  Forgot password?
                </Button>
              </div>

              <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white h-12">Sign In</Button>
            </form>
          </div>

          {/* Sign Up Form */}
          <div className="w-1/2 p-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Create Account</h2>
              <p className="text-gray-600 mt-2">Join us and start your journey</p>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <FloatingInput
                  label="First Name"
                  name="firstName"
                  type="text"
                  value={signupData.firstName}
                  onChange={(e) => setSignupData((prev) => ({ ...prev, firstName: e.target.value }))}
                  placeholder="First name"
                />
                <FloatingInput
                  label="Last Name"
                  name="lastName"
                  type="text"
                  value={signupData.lastName}
                  onChange={(e) => setSignupData((prev) => ({ ...prev, lastName: e.target.value }))}
                  placeholder="Last name"
                />
              </div>

              <FloatingInput
                label="Email"
                name="email"
                type="email"
                value={signupData.email}
                onChange={(e) => setSignupData((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="Enter your email"
              />

              <div className="relative">
                <FloatingInput
                  label="Password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={signupData.password}
                  onChange={(e) => setSignupData((prev) => ({ ...prev, password: e.target.value }))}
                  placeholder="Create a password"
                  clx="pr-12"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-500" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-500" />
                  )}
                </Button>
              </div>

              <div className="flex items-start space-x-3">
                <Checkbox
                  id="terms"
                  checked={signupData.termsAccepted}
                  onCheckedChange={(checked) =>
                    setSignupData((prev) => ({ ...prev, termsAccepted: checked as boolean }))
                  }
                  className="mt-1"
                />
                <Label htmlFor="terms" className="text-sm text-gray-600 leading-relaxed">
                  I agree to the{" "}
                  <Button variant="link" className="text-orange-500 hover:underline p-0 h-auto">
                    Terms and Conditions
                  </Button>
                </Label>
              </div>

              <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white h-12">
                Create Account
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export const authComponents = [
  {
    id: "floating-signin-form",
    name: "Floating Label Signin",
    description: "Modern signin form with floating labels and smooth animations",
    category: "Authentication",
    tags: ["form", "signin", "floating", "animation"],
    preview: <StaticSigninForm />,
    code: `"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import FloatingInput from "@/components/ui/floating-input";
import { Eye, EyeOff } from 'lucide-react';
import { useState } from "react";

export const StaticSigninForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white rounded-lg border shadow-sm">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
        <p className="text-gray-600 mt-2">Please sign in to your account</p>
      </div>
      
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <FloatingInput
          label="Email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
        />
        
        <div className="relative">
          <FloatingInput
            label="Password"
            name="password"
            type={showPassword ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            clx="pr-12"
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4 text-gray-500" />
            ) : (
              <Eye className="h-4 w-4 text-gray-500" />
            )}
          </Button>
        </div>
        
        <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white h-12">
          Sign In
        </Button>
      </form>
    </div>
  );
};`,
  },
  {
    id: "floating-signup-form",
    name: "Floating Label Signup",
    description: "Complete signup form with floating labels and validation styling",
    category: "Authentication",
    tags: ["form", "signup", "floating", "validation"],
    preview: <StaticSignupForm />,
    code: `"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import FloatingInput from "@/components/ui/floating-input";
import { Eye, EyeOff } from 'lucide-react';
import { useState } from "react";

export const StaticSignupForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    termsAccepted: false
  });

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="w-full max-w-md mx-auto p-6 bg-white rounded-lg border shadow-sm">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Create Account</h2>
        <p className="text-gray-600 mt-2">Join us and start your journey</p>
      </div>
      
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-2 gap-4">
          <FloatingInput
            label="First Name"
            name="firstName"
            type="text"
            value={formData.firstName}
            onChange={(e) => handleInputChange("firstName", e.target.value)}
            placeholder="Enter first name"
          />
          <FloatingInput
            label="Last Name"
            name="lastName"
            type="text"
            value={formData.lastName}
            onChange={(e) => handleInputChange("lastName", e.target.value)}
            placeholder="Enter last name"
          />
        </div>
        
        <FloatingInput
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={(e) => handleInputChange("email", e.target.value)}
          placeholder="Enter your email"
        />
        
        <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white h-12">
          Create Account
        </Button>
      </form>
    </div>
  );
};`,
  },
  {
    id: "icon-login-form",
    name: "Icon Login Form",
    description: "Clean login form with icon inputs and gradient styling",
    category: "Authentication",
    tags: ["form", "login", "icons", "gradient"],
    preview: <IconLoginForm />,
    code: `"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Lock, User, Eye, EyeOff } from 'lucide-react';
import { useState } from "react";

export const IconLoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="w-full max-w-sm mx-auto p-6 bg-white rounded-xl shadow-lg border">
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <User className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-xl font-bold text-gray-900">Login</h2>
      </div>
      
      <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="pl-10 h-12 border-gray-300 focus:border-blue-500"
          />
        </div>
        
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="pl-10 pr-10 h-12 border-gray-300 focus:border-blue-500"
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-0 top-0 h-full px-3"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4 text-gray-400" />
            ) : (
              <Eye className="h-4 w-4 text-gray-400" />
            )}
          </Button>
        </div>
        
        <Button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white h-12">
          Sign In
        </Button>
      </form>
    </div>
  );
};`,
  },
  {
    id: "minimal-signup-form",
    name: "Minimal Signup Form",
    description: "Clean and minimal signup form with modern styling",
    category: "Authentication",
    tags: ["form", "signup", "minimal", "clean"],
    preview: <MinimalSignupForm />,
    code: `"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export const MinimalSignupForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  return (
    <div className="w-full max-w-sm mx-auto p-8 bg-gray-50 rounded-2xl">
      <h2 className="text-2xl font-bold text-center mb-8 text-gray-900">Join Us</h2>
      
      <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
        <Input
          type="text"
          placeholder="Full Name"
          value={formData.name}
          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
          className="h-12 bg-white border-0 shadow-sm focus:ring-2 focus:ring-blue-500"
        />
        
        <Input
          type="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
          className="h-12 bg-white border-0 shadow-sm focus:ring-2 focus:ring-blue-500"
        />
        
        <Input
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
          className="h-12 bg-white border-0 shadow-sm focus:ring-2 focus:ring-blue-500"
        />
        
        <Button className="w-full h-12 bg-black hover:bg-gray-800 text-white rounded-xl">
          Get Started
        </Button>
      </form>
    </div>
  );
};`,
  },
  {
    id: "unified-auth-page",
    name: "Complete Auth Page",
    description: "Comprehensive authentication page with multiple form styles and interactive tabs",
    category: "Authentication",
    tags: ["auth", "signin", "signup", "forms", "complete"],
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
  },
  {
    id: "sliding-auth-form",
    name: "Sliding Auth Form",
    description: "Interactive sliding form that switches between signin and signup with smooth animations",
    category: "Authentication",
    tags: ["form", "sliding", "signin", "signup", "animation"],
    preview: <SlidingAuthForm />,
    code: `"use client";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import FloatingInput from "@/components/ui/floating-input";
import { Eye, EyeOff } from 'lucide-react';
import { useState } from "react";

export const SlidingAuthForm = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [signinData, setSigninData] = useState({ email: "", password: "" });
  const [signupData, setSignupData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    termsAccepted: false,
  });

  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Toggle Header */}
      <div className="relative bg-gradient-to-r from-orange-500 to-orange-600 p-1">
        <div className="flex relative">
          <button
            onClick={() => setIsSignUp(false)}
            className={\`flex-1 py-3 text-center font-medium transition-all duration-300 \${
              !isSignUp ? "text-white" : "text-orange-200"
            }\`}
          >
            Sign In
          </button>
          <button
            onClick={() => setIsSignUp(true)}
            className={\`flex-1 py-3 text-center font-medium transition-all duration-300 \${
              isSignUp ? "text-white" : "text-orange-200"
            }\`}
          >
            Sign Up
          </button>
          {/* Sliding indicator */}
          <div
            className={\`absolute bottom-0 left-0 h-1 bg-white transition-all duration-300 ease-in-out \${
              isSignUp ? "translate-x-full" : "translate-x-0"
            }\`}
            style={{ width: "50%" }}
          />
        </div>
      </div>

      {/* Forms Container */}
      <div className="relative overflow-hidden">
        <div
          className={\`flex transition-transform duration-500 ease-in-out \${
            isSignUp ? "-translate-x-full" : "translate-x-0"
          }\`}
          style={{ width: "200%" }}
        >
          {/* Sign In Form */}
          <div className="w-1/2 p-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Welcome Back</h2>
              <p className="text-gray-600 mt-2">Please sign in to your account</p>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <FloatingInput
                label="Email"
                name="email"
                type="email"
                value={signinData.email}
                onChange={(e) => setSigninData(prev => ({ ...prev, email: e.target.value }))}
                placeholder="Enter your email"
              />

              <div className="relative">
                <FloatingInput
                  label="Password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={signinData.password}
                  onChange={(e) => setSigninData(prev => ({ ...prev, password: e.target.value }))}
                  placeholder="Enter your password"
                  clx="pr-12"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-500" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-500" />
                  )}
                </Button>
              </div>

              <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white h-12">
                Sign In
              </Button>
            </form>
          </div>

          {/* Sign Up Form */}
          <div className="w-1/2 p-6">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Create Account</h2>
              <p className="text-gray-600 mt-2">Join us and start your journey</p>
            </div>

            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <FloatingInput
                  label="First Name"
                  name="firstName"
                  type="text"
                  value={signupData.firstName}
                  onChange={(e) => setSignupData(prev => ({ ...prev, firstName: e.target.value }))}
                  placeholder="First name"
                />
                <FloatingInput
                  label="Last Name"
                  name="lastName"
                  type="text"
                  value={signupData.lastName}
                  onChange={(e) => setSignupData(prev => ({ ...prev, lastName: e.target.value }))}
                  placeholder="Last name"
                />
              </div>

              <FloatingInput
                label="Email"
                name="email"
                type="email"
                value={signupData.email}
                onChange={(e) => setSignupData(prev => ({ ...prev, email: e.target.value }))}
                placeholder="Enter your email"
              />

              <div className="relative">
                <FloatingInput
                  label="Password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={signupData.password}
                  onChange={(e) => setSignupData(prev => ({ ...prev, password: e.target.value }))}
                  placeholder="Create a password"
                  clx="pr-12"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="h-4 w-4 text-gray-500" /> : <Eye className="h-4 w-4 text-gray-500" />}
                </Button>
              </div>

              <div className="flex items-start space-x-3">
                <Checkbox
                  id="terms"
                  checked={signupData.termsAccepted}
                  onCheckedChange={(checked) => setSignupData(prev => ({ ...prev, termsAccepted: checked as boolean }))}
                  className="mt-1"
                />
                <Label htmlFor="terms" className="text-sm text-gray-600 leading-relaxed">
                  I agree to the{" "}
                  <Button variant="link" className="text-orange-500 hover:underline p-0 h-auto">
                    Terms and Conditions
                  </Button>
                </Label>
              </div>

              <Button className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white h-12">
                Create Account
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};`,
  },
]
