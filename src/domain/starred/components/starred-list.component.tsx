import type { GithubRepoListItem } from "@/src/core/github/github.types";
import { StarredListItem } from "./starred-list-item.component";

interface StarredListProps {
	repositories: GithubRepoListItem[];
}

export const StarredList = ({ repositories }: StarredListProps) => {
	return (
		<ul className="w-full flex flex-col gap-8">
			{repositories.map((repo) => (
				<StarredListItem key={repo.id} repo={repo} />
			))}
		</ul>
	);
};
