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
    <section id="resources" className="resources" aria-label="All resources">
      <h2>All Resources</h2>
      <div className="resource-list">
        {platforms.map((platform, index) => (
          <span className="resource-chip" key={index}>
            <span className="resource-icon">
              <Image
                src={platform.image}
                alt={platform.name}
                width={28}
                height={28}
              />
            </span>
            {platform.name}
          </span>
        ))}
      </div>
    </section>
  );
}
