import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Caveat } from "next/font/google"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
const caveat = Caveat({ subsets: ["latin"], weight: ["400", "700"] })

export const metadata: Metadata = {
  title: "Happy-Birthday-Mitali-My-Love",
  description: "Created by Viraj",
  generator: "Happy-Birthday-Mitali-My-Love.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`font-sans antialiased`}
        style={{ "--font-caveat": caveat.style.fontFamily } as React.CSSProperties}
      >
        {children}
        <Analytics />
      </body>
    </html>
  )
}
