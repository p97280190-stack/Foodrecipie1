import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { Fredoka } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import Link from "next/link"
import { Suspense } from "react"

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-fredoka",
})

export const metadata: Metadata = {
  title: "v0 App",
  description: "Created with v0",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-sans ${GeistSans.variable} ${fredoka.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          <header className="border-b bg-card/60 backdrop-blur-sm">
            <nav className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
              <Link
                href="/"
                className="flex items-center gap-2 font-semibold text-pretty hover:text-primary transition-colors"
              >
                <span>
                  <span className="text-primary">Nutri</span>
                  <span className="text-accent">Mind</span>
                </span>
              </Link>
              <div className="flex items-center gap-4 text-sm">
                <Link href="/mood" className="hover:text-primary transition-colors">
                  Mood
                </Link>
                <Link href="/health" className="hover:text-primary transition-colors">
                  Health
                </Link>
                <Link href="/fridge" className="hover:text-primary transition-colors">
                  Fridge
                </Link>
              </div>
            </nav>
          </header>
          <main>{children}</main>
          <Analytics />
        </Suspense>
      </body>
    </html>
  )
}
