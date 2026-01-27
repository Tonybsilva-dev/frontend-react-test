import Image from "next/image";
import Link from "next/link";

interface ProfileTabsProps {
	isRepos: boolean;
	isStarred: boolean;
	reposCount?: number;
	starredCount?: number;
}

export const ProfileTabs = ({
  isRepos,
  isStarred,
  reposCount,
  starredCount,
}: ProfileTabsProps) => (
  <div className="flex items-center gap-3 sm:gap-4 md:gap-6 border-b border-brand-border-gray h-10 overflow-x-auto">
    <Link
      href="/"
      className={`flex items-center justify-center gap-2 h-full border-b-2 flex-1 md:flex-initial ${
        isRepos ? "border-brand-red" : "border-transparent"
      }`}
    >
      <Image
        src="/assets/vectors/book-bookmark.svg"
        alt="Repositories"
        width={24}
        height={24}
        className={`h-5 w-5 ${isRepos ? "opacity-100" : "opacity-60 grayscale"}`}
      />
      <span
        className={`text-xs sm:text-sm font-medium ${
          isRepos ? "text-brand-black" : "text-gray-500"
        }`}
      >
					Repositories
      </span>
      {reposCount !== undefined && (
        <span className="ml-1 rounded-full border border-gray-300 bg-gray-100 px-2 sm:px-3 py-0.5 sm:py-1 text-xs text-gray-500">
          {reposCount}
        </span>
      )}
    </Link>

    <Link
      href="/starred"
      className={`flex items-center justify-center gap-2 h-full border-b-2 flex-1 md:flex-initial ${
        isStarred ? "border-brand-red" : "border-transparent"
      }`}
    >
      <Image
        src="/assets/vectors/star.svg"
        alt="Starred"
        width={24}
        height={24}
        className={`h-5 w-5 ${isStarred ? "opacity-100" : "opacity-60 grayscale"}`}
      />
      <span
        className={`text-xs sm:text-sm font-medium ${
          isStarred ? "text-brand-black" : "text-gray-500"
        }`}
      >
					Starred
      </span>
      {starredCount !== undefined && (
        <span className="ml-1 rounded-full border border-gray-300 bg-gray-100 px-2 sm:px-3 py-0.5 sm:py-1 text-xs text-gray-500">
          {starredCount}
        </span>
      )}
    </Link>
  </div>
);
