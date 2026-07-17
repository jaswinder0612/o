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
  return (
    <footer className="relative overflow-hidden border-t border-gray-100 bg-white py-12">
      {/* Background Blur */}
      <div className="absolute left-1/2 top-10 h-72 w-72 -translate-x-1/2 rounded-full bg-[#58BCFF]/15 blur-[120px]" />
      <div className="absolute bottom-0 right-24 h-56 w-56 rounded-full bg-[#58BCFF]/10 blur-[100px]" />

      <div className="relative mx-auto flex max-w-[1440px] flex-col gap-7 px-6 lg:px-40">
        {/* ---------------- Row 1 ---------------- */}
        <div className="flex items-center gap-3">
          <div className="relative h-7 w-7">
            <div className="absolute inset-0 rounded-full border-[6px] border-[#58BCFF]" />
          </div>

          <span className="text-lg font-semibold text-[#222]">
            Overall
          </span>
        </div>

        {/* ---------------- Row 2 ---------------- */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Left Side */}
          <div className="flex flex-wrap items-center gap-8">
            {socialLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-base font-normal transition-colors hover:text-[#58BCFF]"
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* Right Side */}
          <div className="flex items-center gap-10">
            <Link
              href="#"
              className="text-base font-font-normal hover:text-[#58BCFF]"
            >
              Download Now
            </Link>

            <Link
              href="#"
              className="text-base font-normal hover:text-[#58BCFF]"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>

        {/* ---------------- Row 3 ---------------- */}
        <div>
          <p className="text-sm font-normal text-black">
            © 2026 Menufy UI Kit. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}