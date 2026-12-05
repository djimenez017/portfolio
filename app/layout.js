import "./globals.css";
import Navigation from "@/components/navigation/Navigation";
import Footer from "@/components/sections/Footer";
import SprayCanvas from "@/components/ui/SprayCanvas";
import { Source_Sans_3 } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-source-sans",
  weight: ["400", "500", "600"],
});

export const metadata = {
  title: "Daniel Jimenez | Web Developer & SysAdmin",
  description: "Daniel Jimenez – Web Developer & SysAdmin",
  metadataBase: new URL("https://www.jimenez.tech"),
  // openGraph: {
  //images: ["/og-image.png"],
  //},
  twitter: {
    //card: "summary_large_image",
    title: "Daniel Jimenez Portfolio",
    //images: ["/twitter-card.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`scroll-smooth font-sans ${sourceSans.variable}`}>
      <body>
        <SprayCanvas />
        <Navigation />
        {children}
        <Analytics />
        <Footer />
      </body>
    </html>
  );
}
