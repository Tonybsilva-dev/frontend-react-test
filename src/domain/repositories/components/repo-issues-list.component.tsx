import type { GithubIssue } from "@/src/core/github/github.types";

import { RepoIssueItem } from "./repo-issue-item.component";

interface RepoIssuesListProps {
  issues: GithubIssue[];
}

export const RepoIssuesList = ({ issues }: RepoIssuesListProps) => {
  if (issues.length === 0) {
    return (
      <p className="text-zinc-400 text-sm text-center py-8">
        No open issues
      </p>
    );
  }

  const displayedIssues = issues.slice(0, 3);

  return (
    <ul className="w-full flex flex-col gap-4 sm:gap-6 md:gap-8">
      {displayedIssues.map((issue) => (
        <RepoIssueItem key={issue.id} issue={issue} />
      ))}
    </ul>
  );
};
