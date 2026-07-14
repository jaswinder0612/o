export default function PageBackground() {
  return (
     <div
      className="fixed inset-0 -z-10 bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: "url('/images/bg.png')",
      }}
    />
    // <div className="fixed inset-0 -z-10 overflow-hidden">
    //   {/* Base */}
    //   <div className="absolute inset-0 bg-white" />

    //   {/* Left Glow */}
    //   <div
    //     className="
    //       absolute
    //       left-[-180px]
    //       top-[40px]
    //       h-[700px]
    //       w-[700px]
    //       rounded-full
    //       bg-[#58BCFF]/20
    //       blur-[180px]
    //     "
    //   />

    //   {/* Right Glow */}
    //   <div
    //     className="
    //       absolute
    //       right-[-180px]
    //       top-[80px]
    //       h-[700px]
    //       w-[700px]
    //       rounded-full
    //       bg-[#58BCFF]/20
    //       blur-[180px]
    //     "
    //   />

    //   {/* Bottom Glow */}
    //   <div
    //     className="
    //       absolute
    //       bottom-[-250px]
    //       left-1/2
    //       h-[500px]
    //       w-[700px]
    //       -translate-x-1/2
    //       rounded-full
    //       bg-[#58BCFF]/10
    //       blur-[180px]
    //     "
    //   />
    // </div>
  );
}