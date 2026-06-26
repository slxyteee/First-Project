import type { Metadata } from "next"
import "./globals.css"
import { Header } from "@/components/Header"
import { Footer } from "@/components/Footer"
import { CustomCursor } from "@/components/CustomCursor"
import { LoadingScreen } from "@/components/LoadingScreen"

export const metadata: Metadata = {
  title: "Obsidian Atelier | Architecture & Design",
  description: "An ultra-luxury architecture and design firm crafting extraordinary spaces for the world's most discerning clients. Private islands, billionaire residences, and iconic landmarks.",
  keywords: ["architecture", "luxury design", "private island", "billionaire residence", "iconic landmarks", "Obsidian Atelier"],
  openGraph: {
    title: "Obsidian Atelier | Architecture & Design",
    description: "Designing the Extraordinary.",
    siteName: "Obsidian Atelier",
    locale: "en_US",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full antialiased">
        <LoadingScreen />
        <CustomCursor />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
