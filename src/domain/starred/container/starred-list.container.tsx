"use client";

import { useMemo } from "react";

import { useUserStarred } from "@/src/core/github/github.queries";
import type { GithubRepoListItem } from "@/src/core/github/github.types";
import { useGithubUiStore } from "@/src/core/store/github-ui.store";

import { StarredListView } from "../view/starred-list.view";

function matchesQuery(
  repo: { name: string; full_name: string; description: string | null },
  q: string,
) {
  const query = q.trim().toLowerCase();
  if (!query) {
    return true;
  }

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
  if (filters.fork === "only" && !repo.fork) {
    return false;
  }
  if (filters.fork === "exclude" && repo.fork) {
    return false;
  }

  if (filters.archived === "only" && !repo.archived) {
    return false;
  }
  if (filters.archived === "exclude" && repo.archived) {
    return false;
  }

  if (filters.language && repo.language !== filters.language) {
    return false;
  }

  return true;
}

export const StarredListContainer = () => {
  const { username, submittedQuery, filters } = useGithubUiStore();

  const starredQuery = useUserStarred(username, true, filters);

  const filtered = useMemo(() => {
    const list = starredQuery.data ?? [];
    const filteredByFilters = list.filter((r) => matchesFilters(r, filters));
    const matched = filteredByFilters.filter((r) =>
      matchesQuery(r, submittedQuery),
    );

    if (!submittedQuery.trim()) {
      return matched.slice(0, 3);
    }

    return matched;
  }, [starredQuery.data, submittedQuery, filters]);

  return (
    <StarredListView
      isLoading={starredQuery.isLoading}
      error={starredQuery.error ?? null}
      repositories={filtered}
    />
  );
};
