import Link from "next/link";


const socialLinks = [
  { name: "Facebook", href: "#" },
  { name: "Instagram", href: "#" },
  { name: "YouTube", href: "#" },
  { name: "Telegram", href: "#" },
  { name: "TeraBox", href: "#" },
  { name: "Twitter", href: "#" },
  { name: "TikTok", href: "#" },
];

export default function Footer() {
  return(
     <footer className="footer">
         <div className="footer-brand">
            <a className="brand" href="#" aria-label="Ovrall home"><span className="brand-mark"></span><span>Ovrall</span></a>
            <nav aria-label="Supported platforms"><a href="#">Facebook</a><a href="#">Instagram</a><a href="#">Youtube</a><a href="#">Telegram</a><a href="#">Terabox</a><a href="#">Twitter</a><a href="#">TikTok</a></nav>
            <small>© 2026 Menufy UI Kit. All rights reserver</small>
         </div>
         <nav className="footer-links" aria-label="Footer"><a href="#">Download Now</a><a href="#">Terms and condition</a></nav>
      </footer>
  )
 }