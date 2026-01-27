import Image from "next/image";
import type { FormEvent, ReactNode } from "react";

interface ProfileSearchBarProps {
  searchInput: string;
  onSearchChange: (value: string) => void;
  onSubmit: (e: FormEvent) => void;
  filters?: ReactNode;
}

export const ProfileSearchBar = ({
  searchInput,
  onSearchChange,
  onSubmit,
  filters,
}: ProfileSearchBarProps) => (
  <form onSubmit={onSubmit} className="relative w-full">
    <div className="md:hidden relative flex items-center w-full bg-gray-100 rounded-lg px-3 py-2 gap-2">
      {filters && (
        <div className="flex items-center gap-2 shrink-0">{filters}</div>
      )}
      <input
        value={searchInput}
        onChange={(e) => onSearchChange(e.target.value)}
        placeholder="Search Here"
        className="flex-1 h-8 border-0 bg-transparent text-sm text-zinc-500 placeholder:text-zinc-400 outline-none min-w-0"
      />
      <Image
        src="/assets/vectors/search.svg"
        alt="Search"
        width={16}
        height={16}
        className="h-4 w-4 shrink-0"
      />
    </div>

    <div className="hidden md:block lg:hidden w-full">
      {filters && (
        <div className="flex items-center gap-2 mb-3">{filters}</div>
      )}
      <div className="relative flex items-center w-full border-b border-brand-border-gray focus-within:border-zinc-400">
        <Image
          src="/assets/vectors/search.svg"
          alt="Search"
          width={16}
          height={16}
          className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-4 z-10 pointer-events-none"
        />
        <input
          value={searchInput}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search Here"
          className="w-full h-8 border-0 bg-transparent pl-6 pr-3 text-sm text-zinc-500 placeholder:text-zinc-400 outline-none"
        />
      </div>
    </div>

    <div className="hidden lg:flex items-center gap-3 w-full">
      <div className="relative flex items-center flex-1 min-w-0 border-b border-brand-border-gray focus-within:border-zinc-400">
        <Image
          src="/assets/vectors/search.svg"
          alt="Search"
          width={16}
          height={16}
          className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-4 z-10 pointer-events-none"
        />
        <input
          value={searchInput}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search Here"
          className="w-full h-8 border-0 bg-transparent pl-6 pr-3 text-sm text-zinc-500 placeholder:text-zinc-400 outline-none"
        />
      </div>
      {filters && (
        <div className="flex items-center gap-2 shrink-0">{filters}</div>
      )}
    </div>
  </form>
);
