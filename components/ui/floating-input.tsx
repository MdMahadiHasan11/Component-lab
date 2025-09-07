// src/components/ui/floating-input.tsx

"use client"

import type React from "react"
import { useState, forwardRef } from "react"
import { clsx } from "clsx"

// Define the props for the component
type FloatingInputProps = {
  label: string
  name: string
  type?: "text" | "password" | "email" | "tel" | "url" | "select" | "textarea"
  value: string | number // Allow number for select values
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void
  onFocus?: (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void
  onBlur?: (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void
  error?: boolean
  active?: boolean
  className?: string
  children?: React.ReactNode
  rows?: number
  clx?: string
  required?: boolean
  placeholder?: string // Add placeholder prop
}

const FloatingInput = forwardRef<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement, FloatingInputProps>(
  (
    {
      label,
      name,
      type = "text",
      value,
      onChange,
      onFocus,
      onBlur,
      error = false,
      active = false,
      className = "",
      children,
      rows = 4,
      clx,
      placeholder = "", // Destructure placeholder
    },
    ref,
  ) => {
    const [isFocused, setIsFocused] = useState(false)

    const isLabelFloating = isFocused || !!value || active || type === "select"

    const handleFocus = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setIsFocused(true)
      if (onFocus) onFocus(e)
    }

    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setIsFocused(false)
      if (onBlur) onBlur(e)
    }

    let InputElement: "input" | "select" | "textarea" = "input"
    if (type === "select") {
      InputElement = "select"
    } else if (type === "textarea") {
      InputElement = "textarea"
    }

    const commonProps = {
      ref: ref as any,
      id: name,
      name: name,
      value: value,
      onFocus: handleFocus,
      onBlur: handleBlur,
      onChange: onChange,
      className: clsx(
        `box-border ${clx} w-full rounded-md px-4`, // MODIFIED: rounded-md to rounded-lg
        "bg-white dark:bg-gray-800",
        "transition-all duration-200 focus:outline-none border",
        {
          "text-gray-500": type === "select" && !value,
          "text-black dark:text-white": type !== "select" || !!value,
          "h-[50px]": type !== "textarea",
          "py-3 min-h-[100px] resize-y": type === "textarea",
          "border-red-600": error,
          "border-orange-500": isFocused && !error,
          "border-gray-300 dark:border-gray-600": !isFocused && !error,
          "hover:border-orange-500": !isFocused, // Added hover effect
        },
      ),
    }

    return (
      <div className={clsx("relative", className)}>
        <InputElement
          {...commonProps}
          {...(InputElement === "input" && { type })}
          {...(InputElement === "textarea" && { rows })}
          // Conditionally show placeholder only when the label is floating
          placeholder={isLabelFloating ? placeholder : ""}
        >
          {children}
        </InputElement>

        <label
          htmlFor={name}
          className={clsx("absolute transition-all duration-200 ease-in-out pointer-events-none", "left-2 px-1", {
            "top-[-10px] text-xs": isLabelFloating,
            "top-3.5 left-4 text-base": !isLabelFloating && type !== "textarea",
            "top-3 left-4 text-base": !isLabelFloating && type === "textarea",
            "bg-white dark:bg-gray-800": isLabelFloating,
            "text-red-600": error,
            "text-orange-500": isFocused && !error,
            "text-gray-500 dark:text-gray-400": !isFocused && !error,
          })}
        >
          {label}
        </label>
      </div>
    )
  },
)

FloatingInput.displayName = "FloatingInput"

export default FloatingInput
