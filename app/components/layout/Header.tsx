export default function Header() {
  return(
    <header className="topbar">
         <a className="brand" href="#" aria-label="Ovrall home"><span className="brand-mark"></span><span>Ovrall</span></a>
         <nav className="main-nav" aria-label="Primary"><a href="#">Youtube</a><a href="#">Facebook</a><a href="#">Instagram</a><a href="#">Tiktok</a></nav>
         <a className="how-button" href="#resources">How to Work</a>
      </header>
  )
}