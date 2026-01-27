import type { FormEvent, ReactNode } from "react";

import type { GithubUserProfile } from "@/src/core/github/github.types";

import { ProfileMainContent } from "../components/profile-main-content.component";
import { UserProfileSidebar } from "../components/user-profile-sidebar.component";

interface ProfileLayoutViewProps {
	profile: GithubUserProfile | undefined;
	username: string;
	onUsernameChange: (username: string) => void;
	profileLoading: boolean;
	profileError: Error | null;
	isRepos: boolean;
	isStarred: boolean;
	searchInput: string;
	onSearchInputChange: (value: string) => void;
	onSearchSubmit: (e: FormEvent) => void;
	reposCount?: number;
	starredCount?: number;
	children: ReactNode;
}

export const ProfileLayoutView = ({
  profile,
  username,
  onUsernameChange,
  profileLoading,
  profileError,
  isRepos,
  isStarred,
  searchInput,
  onSearchInputChange,
  onSearchSubmit,
  reposCount,
  starredCount,
  children,
}: ProfileLayoutViewProps) => (
  <div className="w-full flex justify-center">
    <div className="w-full max-w-5xl grid grid-cols-1 gap-8 px-24 py-8 md:grid-cols-[var(--width-sidebar)_1fr]">
      <UserProfileSidebar
        profile={profile}
        username={username}
        onUsernameChange={onUsernameChange}
        isLoading={profileLoading}
        error={profileError}
      />

      <ProfileMainContent
        isRepos={isRepos}
        isStarred={isStarred}
        searchInput={searchInput}
        onSearchInputChange={onSearchInputChange}
        onSearchSubmit={onSearchSubmit}
        reposCount={reposCount}
        starredCount={starredCount}
      >
        {children}
      </ProfileMainContent>
    </div>
  </div>
);
