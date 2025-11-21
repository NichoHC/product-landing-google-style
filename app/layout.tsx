import "./globals.css";
import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Product Landing – Google Style",
  description: "A modern, colorful and smooth landing built with Next.js",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-gray-50 dark:bg-[#071023] text-gray-800 dark:text-gray-100 transition-colors`}>
        {children}
      </body>
    </html>
  );
}
