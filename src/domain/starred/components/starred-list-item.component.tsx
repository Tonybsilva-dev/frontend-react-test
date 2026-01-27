import Image from "next/image";

import type { GithubRepoListItem } from "@/src/core/github/github.types";

interface StarredListItemProps {
	repo: GithubRepoListItem;
}

export const StarredListItem = ({ repo }: StarredListItemProps) => (
  <li className="w-full">
    <button
      type="button"
      className="w-full rounded-lg bg-brand-white p-4 text-left"
      style={{ paddingBottom: "12px", paddingTop: "12px" }}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p
            className="truncate font-light text-brand-black"
            style={{
              fontSize: "18px",
              lineHeight: "100%",
              letterSpacing: "0%",
            }}
          >
            <span>{repo.owner.login}</span>
            <span> / </span>
            <span className="text-blue-600 hover:underline">{repo.name}</span>
          </p>
          {repo.description ? (
            <p
              className="line-clamp-2 font-normal text-zinc-600"
              style={{
                marginTop: "6px",
                fontSize: "14px",
                lineHeight: "100%",
                letterSpacing: "0%",
              }}
            >
              {repo.description}
            </p>
          ) : (
            <p
              className="font-normal text-zinc-400"
              style={{
                marginTop: "6px",
                fontSize: "14px",
                lineHeight: "100%",
                letterSpacing: "0%",
              }}
            >
								No description
            </p>
          )}
        </div>
      </div>

      <div
        className="mt-2.5 flex flex-wrap items-center gap-3 font-normal text-black"
        style={{
          fontSize: "14px",
          lineHeight: "100%",
          letterSpacing: "0%",
        }}
      >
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
