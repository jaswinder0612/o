import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import { Space_Grotesk } from "next/font/google";

import "./globals.css";
import PageBackground from "./components/layout/PageBackground";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      
      <body className={spaceGrotesk.className}>
        <PageBackground />
        <Header />
        <main>{children}</main>
        <Footer/>
      </body>
    </html>
  );
}