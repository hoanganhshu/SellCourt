import type { Metadata } from "next";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingContact } from "@/components/layout/floating-contact";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "WebSellCourt — Khóa học trực tuyến cao cấp",
    template: "%s | WebSellCourt",
  },
  description:
    "Nền tảng khóa học trực tuyến cao cấp. Học kỹ năng thực chiến từ chuyên gia hàng đầu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="min-h-screen font-sans antialiased">
        <div className="flex min-h-screen flex-col">
          <AnnouncementBar />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingContact />
        </div>
      </body>
    </html>
  );
}
