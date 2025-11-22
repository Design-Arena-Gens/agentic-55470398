import type { Metadata } from "next";
import { DM_Sans, Rubik } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap"
});

const rubik = Rubik({
  subsets: ["latin"],
  variable: "--font-rubik",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Mawj Studio | دفترك الرقمي الإبداعي",
  description:
    "منتج رقمي متكامل يساعد المبدعين على التخطيط، إدارة الوقت، وتطوير المشاريع بخطوات واضحة وواجهات جذابة.",
  metadataBase: new URL("https://agentic-55470398.vercel.app"),
  openGraph: {
    title: "Mawj Studio | دفترك الرقمي الإبداعي",
    description:
      "أطلق طاقتك الإبداعية مع دفتر رقمي مصمم للمبدعين ورواد الأعمال العرب.",
    url: "https://agentic-55470398.vercel.app",
    siteName: "Mawj Studio",
    locale: "ar",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    site: "@mawjstudio",
    creator: "@mawjstudio"
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${dmSans.variable} ${rubik.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          storageKey="mawj-theme"
        >
          {children}
          <Toaster position="top-center" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
