import type { ReactNode, FormEvent } from "react";
import type { GithubRepoListItem } from "@/src/core/github/github.types";
import { ProfileSearchBar } from "./profile-search-bar.component";
import { ProfileFilterButtons } from "./profile-filter-buttons.component";
import { ProfileTabs } from "./profile-tabs.component";

interface ProfileMainContentProps {
	isRepos: boolean;
	isStarred: boolean;
	searchInput: string;
	onSearchInputChange: (value: string) => void;
	onSearchSubmit: (e: FormEvent) => void;
	reposCount?: number;
	starredCount?: number;
	repositories?: GithubRepoListItem[];
	children: ReactNode;
}

export const ProfileMainContent = ({
	isRepos,
	isStarred,
	searchInput,
	onSearchInputChange,
	onSearchSubmit,
	reposCount,
	starredCount,
	repositories,
	children,
}: ProfileMainContentProps) => {
	return (
		<main>
			<ProfileTabs
				isRepos={isRepos}
				isStarred={isStarred}
				reposCount={reposCount}
				starredCount={starredCount}
			/>

			<div
				className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center"
				style={{ marginBottom: "20px", marginTop: "40px" }}
			>
				<div className="flex-1 min-w-0">
					<ProfileSearchBar
						searchInput={searchInput}
						onSearchInputChange={onSearchInputChange}
						onSubmit={onSearchSubmit}
					/>
				</div>

				<div className="shrink-0">
					<ProfileFilterButtons repositories={repositories} />
				</div>
			</div>

			<div className="mt-6">{children}</div>
		</main>
	);
};
