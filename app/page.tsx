import Image from "next/image";

export default function Home() {
  return (
    <div className="relative flex h-[100svh] flex-col items-center justify-between overflow-hidden p-4 text-white sm:p-8">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <Image
          src="/background.png"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay for better text readability if needed */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Top Section */}
      <div className="relative z-10 flex w-full justify-center pt-4 sm:pt-12">
        <h1 className="text-sm font-extrabold tracking-widest text-white/60 sm:text-xl">
          LAUNCHING SOON
        </h1>
      </div>

      {/* Center Section - Logo */}
      <div className="relative z-10 flex flex-1 w-full min-h-0 items-center justify-center px-4 py-4">
        <div className="relative flex h-full w-full max-w-[600px] items-center justify-center">
          <img
            src="/logo.png"
            alt="Logo"
            className="max-h-full max-w-full w-auto h-auto object-contain drop-shadow-[0_0_25px_rgba(255,255,255,0.2)]"
          />
        </div>
      </div>

      {/* Bottom Section - CTA */}
      <div className="relative z-10 flex w-full flex-col items-center gap-6 pb-4 sm:pb-12 text-center">
        <div className="text-xs font-extrabold tracking-wide text-white/40 sm:text-sm tracking-tight ">
          <p className="">READ OUR NEWSLETTER</p>
          <p className="">TO DON'T MISS OUT</p>
        </div>

        <a
          href="https://licensingradar.beehiiv.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="group relative inline-flex items-center justify-center overflow-hidden rounded-full border border-purple-400/30 bg-purple-900/20 px-10 py-4 font-bold text-white backdrop-blur-md transition-all duration-300 hover:scale-105 hover:border-purple-400/60 hover:bg-purple-900/40 hover:shadow-[0_0_30px_rgba(147,51,234,0.3)] active:scale-95"
        >
          <span className="relative z-10 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">READ THE NEWSLETTER</span>
          <div className="absolute inset-0 -translate-x-[100%] bg-gradient-to-r from-transparent via-purple-400/30 to-transparent transition-transform duration-1000 group-hover:translate-x-[100%]" />
          <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/10" />
        </a>
      </div>
    </div>
  );
}
