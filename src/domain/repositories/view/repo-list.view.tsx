import type { GithubRepoListItem } from "@/src/core/github/github.types";

import { RepoEmptyState } from "../components/repo-empty-state.component";
import { RepoList } from "../components/repo-list.component";

interface RepoListViewProps {
	isLoading: boolean;
	error: Error | null;
	repositories: GithubRepoListItem[];
	onSelectRepo: (repo: { owner: string; name: string }) => void;
}

export const RepoListView = ({
  isLoading,
  error,
  repositories,
  onSelectRepo,
}: RepoListViewProps) => (
  <section className="w-full">
    <div className="w-full">
      {isLoading && <p>Loading repositories…</p>}
      {error && <p>Failed to load repositories.</p>}

      {!isLoading && !error && repositories.length > 0 && (
        <RepoList repositories={repositories} onSelectRepo={onSelectRepo} />
      )}

      {!isLoading && !error && repositories.length === 0 && (
        <RepoEmptyState />
      )}
    </div>
  </section>
);
