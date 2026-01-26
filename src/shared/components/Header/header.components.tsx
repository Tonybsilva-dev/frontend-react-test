import Image from "next/image";

export const Header = () => {
  return (
    <header className="w-full h-18 bg-brand-black text-brand-white">
      <div className="max-w-screen-2xl mx-auto h-full flex items-center px-[96px] pt-[26px]">
        <div className="flex items-center gap-2 p-6">
          <Image 
            src="/github-logo.svg" 
            alt="GitHub Logo" 
            width={32} 
            height={32} 
            className="w-8 h-8" 
          />
          <span className="text-base font-semibold">GitHub</span>
          <span className="text-gray-400">/</span>
          <span className="text-gray-400 text-base">Profile</span>
        </div>
      </div>
    </header>
  );
};