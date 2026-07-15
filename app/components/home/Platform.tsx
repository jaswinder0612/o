

import Image from "next/image";


const platforms = [
  {
    name: "Facebook",
    image: "/images/facebook.png",
  },
  {
    name: "Instagram",
    image: "/images/instagram.png",
  },
  {
    name: "YouTube",
    image: "/images/youtube.png",
  },
  {
    name: "Telegram",
    image: "/images/telegram.png",
  },
  {
    name: "Terabox",
    image: "/images/terabox.png",
  },
  {
    name: "Twitter",
    image: "/images/twitter.png",
  },
  {
    name: "TikTok",
    image: "/images/tiktok.png",
  },
    {
    name: "Terabox1",
    image: "/images/terabox.png",
  },
  {
    name: "Xhamster",
    image: "/images/Xhamster.png",
  },
  {
    name: "Xfree",
    image: "/images/xfree.png",
  },
  {
    name: "30+ More Platforms",
    image: "/images/more.png",
  },
];

export default function Platforms() {
  return (
    <section className="py-16">
      {/* <h2 className="mb-8 text-center text-2xl leading-[100%] tracking-[-0.04em]">
        All Resources
      </h2> */}
      <h2 className="mb-8 text-center text-2xl leading-[100%] tracking-[-0.04em] [text-shadow:0_0_10px_rgba(255,255,255,0.8)]">
  All Resources
</h2>

      <div className="mx-auto flex max-w-[900px] flex-wrap justify-center gap-4">
        {platforms.map((platform) => (
          <div
            key={platform.name}
            className="glass glass-blue flex h-[62px] font-bold items-center gap-3 rounded-[44px] px-[12px] py-[11px]"
          >
            <Image
              src={platform.image}
              alt={platform.name}
              width={28}
              height={28}
            />

            <span className="text-[16px] font-normal">
              {platform.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}