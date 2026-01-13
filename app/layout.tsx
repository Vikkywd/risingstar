import type React from "react"
import type { Metadata } from "next"
import { Nunito } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
})

export const metadata: Metadata = {
  title: "Rising Star Children's Academy | Quality Education in Luanda",
  description:
    "Rising Star Children's Academy provides quality Pre-Primary and Primary education in Luanda, Angola. Nurturing young minds through holistic development and academic excellence.",
  keywords: ["school", "education", "Luanda", "Angola", "pre-primary", "primary", "children academy"],
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${nunito.className} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
