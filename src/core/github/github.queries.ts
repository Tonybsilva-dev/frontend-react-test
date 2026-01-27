import { useQuery, type UseQueryResult } from "@tanstack/react-query";

import type { RepoFilters } from "../store/github-ui.store";
import { githubGet } from "./github.client";
import { githubEndpoints } from "./github.endpoints";
import type {
  GithubIssue,
  GithubRepoDetails,
  GithubRepoListItem,
  GithubUserProfile,
} from "./github.types";

const keys = {
  repos: (username: string, filters: RepoFilters) =>
		["github", "repos", username, filters] as const,
  starred: (username: string, filters: RepoFilters) =>
		["github", "starred", username, filters] as const,
  repo: (owner: string, repo: string) =>
		["github", "repo", owner, repo] as const,
  issues: (owner: string, repo: string) =>
		["github", "issues", owner, repo] as const,
  profile: (username: string) => ["github", "profile", username] as const,
};

const retryLogic = (count: number, err: any) => {
  const status = err?.status as number | undefined;
  if (status === 404 || status === 403) {
    return false;
  }
  return count < 1;
};

export function useUserRepos(
  username: string,
  filters: RepoFilters,
): UseQueryResult<GithubRepoListItem[], Error> {
  return useQuery({
    queryKey: keys.repos(username, filters),
    queryFn: () =>
      githubGet<GithubRepoListItem[]>(
        githubEndpoints.userRepos(username, filters),
      ),
    enabled: !!username?.trim(),
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
    retry: retryLogic,
  });
}

export function useUserStarred(
  username: string,
  enabled: boolean,
  filters: RepoFilters,
): UseQueryResult<GithubRepoListItem[], Error> {
  return useQuery({
    queryKey: keys.starred(username, filters),
    queryFn: () =>
      githubGet<GithubRepoListItem[]>(
        githubEndpoints.userStarred(username, filters),
      ),
    enabled: enabled && !!username?.trim(),
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
    retry: retryLogic,
  });
}

export function useRepoDetails(
  owner: string | null | undefined,
  repo: string | null | undefined,
): UseQueryResult<GithubRepoDetails, Error> {
  const o = owner?.trim() ?? "";
  const r = repo?.trim() ?? "";

  return useQuery({
    queryKey: keys.repo(o, r),
    queryFn: () =>
      githubGet<GithubRepoDetails>(githubEndpoints.repoDetails(o, r)),
    enabled: !!o && !!r,
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
    retry: retryLogic,
  });
}

export function useRepoIssues(
  owner: string | null | undefined,
  repo: string | null | undefined,
): UseQueryResult<GithubIssue[], Error> {
  const o = owner?.trim() ?? "";
  const r = repo?.trim() ?? "";

  return useQuery({
    queryKey: keys.issues(o, r),
    queryFn: () =>
      githubGet<GithubIssue[]>(githubEndpoints.repoIssues(o, r)),
    enabled: !!o && !!r,
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
    retry: retryLogic,
  });
}

export function useUserProfile(
  username: string,
): UseQueryResult<GithubUserProfile, Error> {
  return useQuery({
    queryKey: keys.profile(username),
    queryFn: () =>
      githubGet<GithubUserProfile>(githubEndpoints.userProfile(username)),
    enabled: !!username?.trim(),
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
    retry: retryLogic,
  });
}
