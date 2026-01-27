import type { GithubRepoListItem } from "@/src/core/github/github.types";

import { StarredEmptyState } from "../components/starred-empty-state.component";
import { StarredList } from "../components/starred-list.component";

interface StarredListViewProps {
	isLoading: boolean;
	error: Error | null;
	repositories: GithubRepoListItem[];
}

export const StarredListView = ({
  isLoading,
  error,
  repositories,
}: StarredListViewProps) => (
  <section className="w-full">
    {isLoading && <p>Loading starred…</p>}
    {error && <p>Failed to load starred.</p>}

    {!isLoading && !error && repositories.length > 0 && (
      <StarredList repositories={repositories} />
    )}

    {!isLoading && !error && repositories.length === 0 && (
      <StarredEmptyState />
    )}
  </section>
);
