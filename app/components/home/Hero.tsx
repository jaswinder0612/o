import Platforms from "./Platform";
import SearchBox from "./SearchBox";

export default function Hero() {

  return (
      <section className="hero" aria-labelledby="hero-title">
         <div className="light-beam beam-left"></div>
         <div className="light-beam beam-right"></div>
         <span className="eyebrow">Free Download</span>
         <h1 id="hero-title">Free URL to <br/> Video Downloader</h1>
         <p className="hero-copy">Creators upload files via Dashboard or Telegram Bots. Consumers access them on the app. Monetization starts from the 1st view.</p>
        <SearchBox/>
        <Platforms/>
      </section>
  );
}