import "./globals.css"
import { Inter } from "next/font/google"
import { Providers } from "./components/Providers"
import type React from "react" // Added import for React

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "ResumeX - Effortless Resume Extraction",
  description: "Extract resumes from any text with ease and accuracy.",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <Providers>
        <body className={inter.className}>
          {children}
        </body>
      </Providers>
    </html>
  )
}

