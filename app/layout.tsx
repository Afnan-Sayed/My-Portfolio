import type React from "react"
import type { Metadata } from "next"
import { Space_Grotesk, DM_Sans } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { Suspense } from "react"
import "./globals.css"

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
})

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Afnan Sayed - Java Spring Boot Developer | Full-Stack Engineer | Portfolio",
  description:
    "Professional portfolio of Afnan Sayed - Java Spring Boot Developer, Full-Stack Engineer, AWS Cloud Architect, and Problem Solver. Showcasing innovative projects and technical expertise.",
  generator: "v0.app",
  keywords: [
    "Java Spring Boot",
    "Full-Stack Developer",
    "AWS Cloud Architect",
    "Software Engineer",
    "Portfolio",
    "React",
    "Next.js",
    "ASP.NET",
    "Cairo Egypt",
    "FCAI-CU",
  ],
  authors: [{ name: "Afnan Sayed", url: "https://www.linkedin.com/in/afnan-sayed-5354a0262/" }],
  creator: "Afnan Sayed",
  openGraph: {
    title: "Afnan Sayed - Java Spring Boot Developer & Full-Stack Engineer",
    description:
      "Professional portfolio showcasing Java Spring Boot development, full-stack engineering, AWS cloud architecture expertise, and innovative project solutions.",
    type: "website",
    locale: "en_US",
    siteName: "Afnan Sayed Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Afnan Sayed - Java Spring Boot Developer",
    description:
      "Full-Stack Engineer & AWS Cloud Architect passionate about creating innovative solutions through technology.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="canonical" href="https://your-domain.com" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#003366" />
      </head>
      <body className={`font-sans ${spaceGrotesk.variable} ${dmSans.variable} antialiased`}>
        <Suspense fallback={null}>
          <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
            {children}
          </ThemeProvider>
        </Suspense>
        <Analytics />
      </body>
    </html>
  )
}
