import "@/app/globals.css"
import { Inter } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"
import { getPortfolioConfig } from "@/lib/portfolio-config"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: getPortfolioConfig().title,
  description: getPortfolioConfig().description,
  generator: 'v0.dev'
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="dark">
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
