import "./globals.css";
import type { Metadata } from "next";
import localFont from 'next/font/local';
import Header from "./_components/Header/Header";

const fragmentMono = localFont({
  src: '../public/fonts/fragmentMono.woff2',
});

export const metadata: Metadata = {
  title: "Adaline - HSMP",
  description: "Adaline - HSMP Clone built with Next.js, Tailwind CSS and Framer Motion.",
  icons: {
    icon: "/favicon.png ",
  },
  alternates: {
    canonical: "",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${fragmentMono.className} antialiased`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
