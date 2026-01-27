import Image from "next/image";

import type { GithubRepoDetails } from "@/src/core/github/github.types";

interface RepoDetailsOverviewProps {
  repo: GithubRepoDetails;
}

export const RepoDetailsOverview = ({ repo }: RepoDetailsOverviewProps) => (
  <div className="flex flex-col items-center text-center gap-4 sm:gap-6">
    <div className="h-20 w-20 sm:h-24 sm:w-24 overflow-hidden rounded-full bg-zinc-200 shrink-0">
      <Image
        src={repo.owner.avatar_url}
        alt={repo.owner.login}
        width={96}
        height={96}
        className="h-full w-full object-cover"
      />
    </div>
    <div className="flex flex-col items-center text-center flex-1 min-w-0">
      <p className="font-light text-brand-black text-base sm:text-lg md:text-xl leading-none">
        <span>{repo.owner.login}</span>
        <span> / </span>
        <a
          href={repo.html_url}
          target="_blank"
          rel="noreferrer"
          className="text-blue-600 hover:underline"
        >
          {repo.name}
        </a>
      </p>
      {repo.description ? (
        <p className="mt-2 sm:mt-3 font-normal text-zinc-600 text-xs sm:text-sm md:text-base">
          {repo.description}
        </p>
      ) : null}
    </div>
  </div>
);
