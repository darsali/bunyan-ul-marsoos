import type { Metadata } from "next"
import { Inter, Playfair_Display } from "next/font/google"

import "@/assets/styles/globals.css"

const inter = Inter({
  display: "swap",
  weight: "variable",
  variable: "--font-inter",
  subsets: ["latin"],
})

const playfair = Playfair_Display({
  display: "swap",
  weight: "variable",
  variable: "--font-playfair",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Project Bunyan Marsoos | Standing for Justice",
  description:
    "Project Bunyan Marsoos - Pakistan's digital initiative launched on May 10, 2025, standing strong for justice, truth, and sovereignty against injustice.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${playfair.variable} antialiased`}>{children}</body>
    </html>
  )
}
