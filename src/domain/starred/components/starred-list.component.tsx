import type { GithubRepoListItem } from "@/src/core/github/github.types";

import { StarredListItem } from "./starred-list-item.component";

interface StarredListProps {
	repositories: GithubRepoListItem[];
}

export const StarredList = ({ repositories }: StarredListProps) => (
  <ul className="w-full flex flex-col gap-4 sm:gap-6 md:gap-8">
    {repositories.map((repo) => (
      <StarredListItem key={repo.id} repo={repo} />
    ))}
  </ul>
);
