"use client";

import { useMemo } from "react";

import { useUserRepos } from "@/src/core/github/github.queries";
import type { GithubRepoListItem } from "@/src/core/github/github.types";
import { useGithubUiStore } from "@/src/core/store/github-ui.store";

import { RepoListView } from "../view/repo-list.view";

function matchesQuery(
  repo: { name: string; full_name: string; description: string | null },
  q: string,
) {
  const query = q.trim().toLowerCase();
  if (!query) {return true;}

  return (
    repo.name.toLowerCase().includes(query) ||
		repo.full_name.toLowerCase().includes(query) ||
		(repo.description?.toLowerCase().includes(query) ?? false)
  );
}

function matchesFilters(
  repo: GithubRepoListItem,
  filters: { fork: string; archived: string; language: string | null },
): boolean {
  if (filters.fork === "only" && !repo.fork) {return false;}
  if (filters.fork === "exclude" && repo.fork) {return false;}

  if (filters.archived === "only" && !repo.archived) {return false;}
  if (filters.archived === "exclude" && repo.archived) {return false;}

  if (filters.language && repo.language !== filters.language) {return false;}

  return true;
}

export const RepoListContainer = () => {
  const { username, submittedQuery, selectRepo, filters } = useGithubUiStore();

  const reposQuery = useUserRepos(username, filters);

  const filtered = useMemo(() => {
    const list = reposQuery.data ?? [];
    const filteredByFilters = list.filter((r) => matchesFilters(r, filters));
    const matched = filteredByFilters.filter((r) => matchesQuery(r, submittedQuery));

    if (!submittedQuery.trim()) {
      return matched.slice(0, 3);
    }

    return matched;
  }, [reposQuery.data, submittedQuery, filters]);

  return (
    <RepoListView
      isLoading={reposQuery.isLoading}
      error={reposQuery.error ?? null}
      repositories={filtered}
      onSelectRepo={selectRepo}
    />
  );
};
