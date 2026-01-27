import type { FormEvent, ReactNode } from "react";

import type { GithubRepoListItem } from "@/src/core/github/github.types";

import { ProfileFilterButtons } from "./profile-filter-buttons.component";
import { ProfileSearchBar } from "./profile-search-bar.component";
import { ProfileTabs } from "./profile-tabs.component";

interface ProfileMainContentProps {
	isRepos: boolean;
	isStarred: boolean;
	searchInput: string;
	onSearchChange: (value: string) => void;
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
  onSearchChange,
  onSearchSubmit,
  reposCount,
  starredCount,
  repositories,
  children,
}: ProfileMainContentProps) => (
  <main>
    <ProfileTabs
      isRepos={isRepos}
      isStarred={isStarred}
      reposCount={reposCount}
      starredCount={starredCount}
    />

    <div className="mt-4 sm:mt-6 md:mt-10 mb-3 sm:mb-4 md:mb-5">
      <ProfileSearchBar
        searchInput={searchInput}
        onSearchChange={onSearchChange}
        onSubmit={onSearchSubmit}
        filters={<ProfileFilterButtons repositories={repositories} />}
      />
    </div>

    <div className="mt-6">{children}</div>
  </main>
);
