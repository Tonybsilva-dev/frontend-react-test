import Image from "next/image";
import type { FormEvent } from "react";

interface ProfileSearchBarProps {
	searchInput: string;
	onSearchInputChange: (value: string) => void;
	onSubmit: (e: FormEvent) => void;
}

export const ProfileSearchBar = ({
	searchInput,
	onSearchInputChange,
	onSubmit,
}: ProfileSearchBarProps) => {
	return (
		<form onSubmit={onSubmit} className="relative w-full">
			<div className="relative flex items-center w-full">
				<Image
					src="/assets/vectors/search.svg"
					alt="Search"
					width={16}
					height={16}
					className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-4 z-10 pointer-events-none"
				/>
				<input
					value={searchInput}
					onChange={(e) => onSearchInputChange(e.target.value)}
					placeholder="Search Here"
					style={{ paddingLeft: "24px" }}
					className="w-full h-8 border-0 border-b border-brand-border-gray bg-transparent pl-6 pr-3 text-sm text-zinc-500 placeholder:text-zinc-400 outline-none focus:border-zinc-400"
				/>
			</div>
		</form>
	);
};
