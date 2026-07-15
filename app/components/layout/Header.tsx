export default function Header() {
  return (
    <header
      className="
        sticky
        h-[76px]
        w-full
        top-0
        z-50
       bg-transparent
       glass-navbar
        backdrop-blur-[100px]
      "
    >
      <div
        className="
          mx-auto
          flex
          h-full
          max-w-[1440px]
          items-center
          justify-between
          px-[160px]
          py-[18px]
        "
      >
        <div className="flex items-center gap-2">
          <div className="relative h-7 w-7">
            {/* Outer Circle */}
            <div className="absolute inset-0 rounded-full border-[6px] border-[#58BCFF]" />
          </div>

          <h1 className="font-medium text-[20px] leading-[28px] font-bold text-black">
            Ovrall
          </h1>
        </div>

        <nav className="flex items-center font-bold gap-8  text-[14px]">
          <a>Youtube</a>
          <a>Facebook</a>
          <a>Instagram</a>
          <a>Tiktok</a>
        </nav>

        <button
          className="glass-button
            rounded-[10px]
            text-[14px]
           gap-10
           w-[105px]
           h-[40px]
            text-white
            bg-gradient-to-b
            from-[#0059D7]
            to-[#58BCFF]
            bg-blue-500
          "
        >
          How It Works
        </button>
      </div>

      <div
        className=" absolute
      bottom-0
      left-0
      h-[2px]
      w-full
      bg-gradient-to-r
      from-black/10
      via-white/15
      to-black/5"
      />
    </header>
  );
}