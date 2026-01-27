import Image from "next/image";

export const Header = () => (
  <header className="w-full h-18 bg-brand-black text-brand-white">
    <div className="w-full flex justify-center items-center h-full">
      <div className="w-full max-w-7xl h-full flex items-center px-24">
        <div className="flex items-center gap-2">
          <Image
            src="/github-logo.svg"
            alt="GitHub Logo"
            width={124}
            height={30}
            className="w-31 h-8"
          />

          <span className="text-white">/</span>
          <span className="text-white text-base">Profile</span>
        </div>
      </div>
    </div>
  </header>
);
