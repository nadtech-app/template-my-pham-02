import Script from "next/script";
import type { Metadata } from "next";
import { site } from "@/lib/data";
import { Header } from "@/components/sites/buffme/Header";
import { Footer, FloatingContact } from "@/components/sites/buffme/Footer";
import "./globals.css";


export const metadata: Metadata = {
  title: { default: site.name, template: `%s` },
  icons: { icon: site.favicon },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className="antialiased">
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css" /><link rel="stylesheet" href="/fa-icon-size.css" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Nunito:wght@200..1000&family=Vollkorn:wght@400..900&display=swap" />
      </head>
      <body className="overflow-x-clip">
        <script src="/demo-form.js" async />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingContact />
        <Script src="/gsap-fx.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
