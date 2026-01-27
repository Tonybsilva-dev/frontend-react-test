import type { GithubIssue } from "@/src/core/github/github.types";

interface RepoIssueItemProps {
  issue: GithubIssue;
}

export const RepoIssueItem = ({ issue }: RepoIssueItemProps) => (
  <li className="w-full">
    <button
      type="button"
      className="w-full rounded-lg bg-brand-white py-2 px-3 sm:py-3 sm:px-4 text-left hover:bg-gray-50 flex items-center justify-between gap-4"
    >
      <div className="min-w-0 flex-1">
        <p className="font-semibold text-brand-black text-sm sm:text-base leading-none truncate">
          {issue.title}
        </p>
        <p className="mt-1.5 font-normal text-zinc-600 text-xs sm:text-sm leading-none">
          {issue.user.login}
        </p>
      </div>
      <span className="text-zinc-400 shrink-0">&gt;</span>
    </button>
  </li>
);
