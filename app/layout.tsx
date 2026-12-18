import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { Navigation } from "@/components/navigation"

export const metadata: Metadata = {
  title: "Francis Anigbogu | Technical Product Manager — AI & Data Products",
  description: "Francis Anigbogu works at the intersection of product management, data and AI—turning complex problems into useful, dependable products.",
  openGraph: {
    title: "Francis Anigbogu | Technical Product Manager — AI & Data Products",
    description: "Product thinking, technical fluency and thoughtful execution.",
    type: "website",
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body><Navigation />{children}</body></html>
}
