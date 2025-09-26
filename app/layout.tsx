import type React from "react"
import type { Metadata } from "next"
import { Cairo } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"

// تعريف خط Cairo
const cairo = Cairo({ 
  subsets: ["arabic", "latin"], 
  display: "swap", 
  variable: "--font-cairo",
  // Make Cairo the primary font family
  fallback: ["system-ui", "sans-serif"]
});

export const metadata: Metadata = {
  title: "جو واصل | منصة لطلب العملاء المؤهلين للشركات والمؤسسات",
  description: "منصة B2B لطلب العملاء المحققين والمؤهلين للشركات والمؤسسات",
  icons: {
    icon: "https://i.ibb.co/Nnx6MWH6/GWLogo.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ar" dir="rtl">
            <head>
        <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&display=swap" rel="stylesheet">
        </link>
      </head>
      <body className={`${cairo.className} font-cairo`} style={{ fontFamily: 'var(--font-cairo), system-ui, sans-serif' }}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
