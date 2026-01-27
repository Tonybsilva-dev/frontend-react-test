import { GithubRepoListItem } from "@/src/core/github/github.types";

import { RepoListItem } from "./repo-list-item.component";

interface RepoListProps {
	repositories: GithubRepoListItem[];
	onSelectRepo: (repo: { owner: string; name: string }) => void;
}

export const RepoList = ({ repositories, onSelectRepo }: RepoListProps) => (
  <ul className="w-full flex flex-col gap-4 sm:gap-6 md:gap-8">
    {repositories.map((repo) => (
      <RepoListItem key={repo.id} repo={repo} onSelect={onSelectRepo} />
    ))}
  </ul>
);
