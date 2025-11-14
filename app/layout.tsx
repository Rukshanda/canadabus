import "./globals.css";
import { Inter } from "next/font/google";
import { ReactQueryProvider, ToastProvider } from "@/providers";
import Footer from "@/components/footer-section";
import Header from "@/components/header-section";
import Script from "next/script";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Canada Bus App",
  description: "Enterprise-grade Next.js 16 setup",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ReactQueryProvider>
          <Header />
          {children}
          <Footer />
          <ToastProvider />
        </ReactQueryProvider>

        {/* Google Places Script */}
        <Script
          src={`https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_API_KEY}&libraries=places`}
          strategy="beforeInteractive"
        />
      </body>
    </html>
  );
}
