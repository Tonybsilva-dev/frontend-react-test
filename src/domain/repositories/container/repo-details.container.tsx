"use client";

import { useParams } from "next/navigation";

import { useRepoDetails, useRepoIssues } from "@/src/core/github/github.queries";

import { RepoDetailsView } from "../view/repo-details.view";

export const RepoDetailsContainer = () => {
  const params = useParams();
  const owner = params?.owner as string | undefined;
  const name = params?.name as string | undefined;

  const repoDetailsQuery = useRepoDetails(owner, name);
  const issuesQuery = useRepoIssues(owner, name);

  const isLoading = repoDetailsQuery.isLoading || issuesQuery.isLoading;
  const error = repoDetailsQuery.error || issuesQuery.error;

  return (
    <RepoDetailsView
      repoDetails={repoDetailsQuery.data}
      issues={issuesQuery.data ?? []}
      isLoading={isLoading}
      error={error ?? null}
    />
  );
};
