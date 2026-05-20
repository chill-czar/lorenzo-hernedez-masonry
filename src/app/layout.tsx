import "~/styles/globals.css";

import { type Metadata } from "next";
import { Montserrat, Hanken_Grotesk } from "next/font/google";
import Navbar from "~/components/layout/Navbar";
import Footer from "~/components/layout/Footer";

export const metadata: Metadata = {
  title: "Hernandez Masonry | Expert Craftsmanship Since 2007",
  description: "Lorenzo Hernandez Masonry LLC",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-hanken-grotesk",
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${hankenGrotesk.variable}`}>
      <body className="bg-background text-on-background font-body-md antialiased selection:bg-secondary-container selection:text-on-secondary-container flex flex-col min-h-screen">
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
