import Image from "next/image";

import type { GithubRepoDetails } from "@/src/core/github/github.types";

interface RepoDetailsStatsProps {
  repo: GithubRepoDetails;
}

export const RepoDetailsStats = ({ repo }: RepoDetailsStatsProps) => (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
    <div className="bg-brand-white rounded-lg py-4 px-6 text-center">
      <p className="font-semibold text-brand-black text-xl sm:text-2xl flex items-center justify-center gap-1">
        <span aria-hidden>★</span>
        {repo.stargazers_count}
      </p>
      <p className="mt-2 font-normal text-zinc-600 text-sm">Stars</p>
    </div>
    <div className="bg-brand-white rounded-lg py-4 px-6 text-center">
      <p className="font-semibold text-brand-black text-xl sm:text-2xl flex items-center justify-center gap-1">
        <Image
          src="/assets/vectors/branch.svg"
          alt="Forks"
          width={20}
          height={20}
          className="h-5 w-5"
        />
        {repo.forks_count}
      </p>
      <p className="mt-2 font-normal text-zinc-600 text-sm">Forks</p>
    </div>
    <div className="bg-brand-white rounded-lg py-4 px-6 text-center">
      <p className="font-semibold text-brand-black text-xl sm:text-2xl">
        {repo.open_issues_count}
      </p>
      <p className="mt-2 font-normal text-zinc-600 text-sm">Issues abertas</p>
    </div>
  </div>
);
