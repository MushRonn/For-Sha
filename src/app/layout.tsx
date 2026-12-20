import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Dancing_Script } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/ThemeProvider";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dancing = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dancing",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Somewhere in My Memories",
  description:
    "A quiet digital letter and scrapbook of memories, gratitude, and things left unsaid.",
  openGraph: {
    title: "Somewhere in My Memories",
    description:
      "A quiet digital letter and scrapbook of memories, gratitude, and things left unsaid.",
    type: "website",
  },
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${dancing.variable}`}
    >
      <body className="bg-ivory text-charcoal antialiased">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
