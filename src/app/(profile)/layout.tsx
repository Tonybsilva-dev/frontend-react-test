"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import type { FormEvent } from "react";

import {
  useUserProfile,
  useUserRepos,
  useUserStarred,
} from "@/src/core/github/github.queries";
import { useGithubUiStore } from "@/src/core/store/github-ui.store";
import { ProfileMainContent } from "@/src/domain/user/components/profile-main-content.component";
import { UserProfileSidebar } from "@/src/domain/user/components/user-profile-sidebar.component";
import { Header } from "@/src/shared/components/Header/header.components";

export default function ProfileLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const {
    username,
    setUsername,
    searchInput,
    setSearchInput,
    submitSearch,
    filters,
  } = useGithubUiStore();

  const isRepos = pathname === "/";
  const isStarred = pathname.startsWith("/starred");

  const profileQuery = useUserProfile(username);
  const reposQuery = useUserRepos(username, filters);
  const starredQuery = useUserStarred(username, isStarred, filters);

  const profile = profileQuery.data;
  const reposCount = reposQuery.data?.length;
  const starredCount = starredQuery.data?.length;

  const currentRepositories = isStarred ? starredQuery.data : reposQuery.data;

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    submitSearch();
  }

  return (
    <div className="w-full min-h-screen bg-white">
      <div className="hidden md:block">
        <Header />
      </div>
      <div className="w-full flex justify-center mt-4 sm:mt-6 md:mt-8">
        <div className="w-full max-w-7xl grid grid-cols-1 gap-4 sm:gap-6 md:gap-8 px-4 sm:px-6 md:px-12 lg:px-24 py-4 sm:py-6 md:py-8 md:grid-cols-[var(--width-sidebar)_1fr]">
          <UserProfileSidebar
            profile={profile}
            username={username}
            onUsernameChange={setUsername}
            isLoading={profileQuery.isLoading}
            error={profileQuery.error ?? null}
          />

          <ProfileMainContent
            isRepos={isRepos}
            isStarred={isStarred}
            searchInput={searchInput}
            onSearchChange={setSearchInput}
            onSearchSubmit={onSubmit}
            reposCount={reposCount}
            starredCount={starredCount}
            repositories={currentRepositories}
          >
            {children}
          </ProfileMainContent>
        </div>
      </div>
    </div>
  );
}
