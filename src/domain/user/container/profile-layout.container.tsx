"use client";

import { usePathname } from "next/navigation";
import { FormEvent, ReactNode } from "react";

import { useUserProfile } from "@/src/core/github/github.queries";
import { useGithubUiStore } from "@/src/core/store/github-ui.store";

import { ProfileLayoutView } from "../view/profile-layout.view";

interface ProfileLayoutContainerProps {
	children: ReactNode;
}

export const ProfileLayoutContainer = ({
  children,
}: ProfileLayoutContainerProps) => {
  const pathname = usePathname();

  const { username, setUsername, searchInput, setSearchInput, submitSearch } =
		useGithubUiStore();

  const isRepos = pathname === "/";
  const isStarred = pathname.startsWith("/starred");

  const profileQuery = useUserProfile(username);
  const profile = profileQuery.data;

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    submitSearch();
  }

  return (
    <ProfileLayoutView
      profile={profile}
      username={username}
      onUsernameChange={setUsername}
      profileLoading={profileQuery.isLoading}
      profileError={profileQuery.error ?? null}
      isRepos={isRepos}
      isStarred={isStarred}
      searchInput={searchInput}
      onSearchInputChange={setSearchInput}
      onSearchSubmit={onSubmit}
    >
      {children}
    </ProfileLayoutView>
  );
};
