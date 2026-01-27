import type { RepoFilters } from "../store/github-ui.store";

const BASE = "https://api.github.com";

function buildQueryParams(filters: RepoFilters): string {
  const params = new URLSearchParams();

  params.set("per_page", "100");
  params.set("type", "all");

  const sortMap: Record<string, string> = {
    updated: "updated",
    stars: "updated",
    name: "full_name",
  };
  params.set("sort", sortMap[filters.sort] || "updated");
  params.set("direction", filters.direction);

  return params.toString();
}

export const githubEndpoints = {
  userRepos: (username: string, filters?: RepoFilters) => {
    const defaultFilters: RepoFilters = {
      sort: "updated",
      direction: "desc",
      fork: "all",
      archived: "all",
      language: null,
    };
    const queryParams = buildQueryParams(filters || defaultFilters);
    return `${BASE}/users/${encodeURIComponent(username)}/repos?${queryParams}`;
  },

  userStarred: (username: string, filters?: RepoFilters) => {
    const defaultFilters: RepoFilters = {
      sort: "updated",
      direction: "desc",
      fork: "all",
      archived: "all",
      language: null,
    };
    const queryParams = buildQueryParams(filters || defaultFilters);
    return `${BASE}/users/${encodeURIComponent(username)}/starred?${queryParams}`;
  },

  userProfile: (username: string) =>
    `${BASE}/users/${encodeURIComponent(username)}`,

  repoDetails: (owner: string, repo: string) =>
    `${BASE}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,

  repoIssues: (owner: string, repo: string) =>
    `${BASE}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/issues?state=open&per_page=100`,
} as const;
