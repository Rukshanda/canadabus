import "./globals.css";
import { Inter } from "next/font/google";
import { ReactQueryProvider, ToastProvider } from "@/providers";
import Footer from "@/components/footer-section";
import Header from "@/components/header-section";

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
          <Header/>
          {children}
          <Footer/>
          <ToastProvider />
        </ReactQueryProvider>
      </body>
    </html>
  );
}
