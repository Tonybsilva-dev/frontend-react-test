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

    <div className="mt-10 mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
      <div className="flex-1 min-w-0">
        <ProfileSearchBar
          searchInput={searchInput}
          onSearchChange={onSearchChange}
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
