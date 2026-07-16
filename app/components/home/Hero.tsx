import SearchBox from "./SearchBox";

type HeroProps = {
  onSearch: (url: string) => void;
};

export default function Hero({ onSearch }: HeroProps) {

  return (
    <section className=" w-full pt-[68px] text-center">
      <span
        className="
    inline-flex
    h-[28px]
    items-center
    justify-center
    rounded-full
    border
    border-[#58BCFF]/20
    bg-[#58BCFF]/[0.12]
    px-[12px]
    py-[6px]
    text-[12px]
    font-semibold
    backdrop-blur-[24px]
  "
      >
        Free Download
      </span>

      <h1 className="font-bold text-[64px] leading-[72px] tracking-[-0.04em] bg-gradient-to-b from-[#50A8E2] to-white
    bg-clip-text
    text-transparent font-space mt-8  tracking-[-0.04em]">
        Free URL to
        <br />
        Video Downloader
      </h1>

      <p className="mx-auto mt-6 max-w-2xl font-normal text-base">
        Creators upload files via Dashboard or Telegram Bots. Consumers access them on the app. Monetization starts from the 1st view.
      </p>
      <div className="mx-auto mt-8 flex justify-center">
        <SearchBox onSearch={onSearch} />

      </div>
    </section>
  );
}