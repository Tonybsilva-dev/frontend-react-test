"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

import type { GithubRepoListItem } from "@/src/core/github/github.types";

interface StarredListItemProps {
	repo: GithubRepoListItem;
}

export const StarredListItem = ({ repo }: StarredListItemProps) => {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/repo/${repo.owner.login}/${repo.name}`);
  };

  return (
    <li className="w-full">
      <button
        type="button"
        onClick={handleClick}
        className="w-full rounded-lg bg-brand-white py-2 px-3 sm:py-3 sm:px-4 text-left"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <p className="truncate font-light text-brand-black text-base sm:text-lg leading-none">
              <span>{repo.owner.login}</span>
              <span> / </span>
              <span className="text-blue-600 hover:underline">{repo.name}</span>
            </p>
            {repo.description ? (
              <p className="line-clamp-2 font-normal text-zinc-600 mt-1.5 text-xs sm:text-sm leading-none">
                {repo.description}
              </p>
            ) : (
              <p className="font-normal text-zinc-400 mt-1.5 text-xs sm:text-sm leading-none">
							No description
              </p>
            )}
          </div>
        </div>

        <div className="mt-2 sm:mt-2.5 flex flex-wrap items-center gap-2 sm:gap-3 font-normal text-black text-xs sm:text-sm leading-none">
          {repo.language ? (
            <span>{repo.language}</span>
          ) : (
            <span>Unknown language</span>
          )}

          <span className="inline-flex items-center gap-1">
            <Image
              src="/assets/vectors/branch.svg"
              alt="Forks"
              width={20}
              height={20}
              className="h-5 w-5"
            />
            {repo.forks_count}
          </span>
        </div>
      </button>
    </li>
  );
};
