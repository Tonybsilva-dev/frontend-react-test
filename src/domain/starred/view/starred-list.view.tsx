import type { GithubRepoListItem } from "@/src/core/github/github.types";
import { StarredList } from "../components/starred-list.component";
import { StarredEmptyState } from "../components/starred-empty-state.component";

interface StarredListViewProps {
	isLoading: boolean;
	error: Error | null;
	repositories: GithubRepoListItem[];
}

export const StarredListView = ({
	isLoading,
	error,
	repositories,
}: StarredListViewProps) => {
	return (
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
};
