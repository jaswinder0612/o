import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import "./globals.css";
import Hero from "./components/home/Hero";

export default function RootLayout() {
  return (
    <html lang="en">
      <body
        className="inter_fa93af41-module__0D_jrq__className"
        data-new-gr-c-s-check-loaded="14.1310.0"
        data-gr-ext-installed=""
      >
        <div hidden></div>
        <main className="site-shell">
          <Header />
          <Hero />
          <Footer />
        </main>
      </body>
    </html>
  );
}
