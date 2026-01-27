import type { GithubIssue, GithubRepoDetails } from "@/src/core/github/github.types";

import { RepoDetailsHeader } from "../components/repo-details-header.component";
import { RepoDetailsOverview } from "../components/repo-details-overview.component";
import { RepoDetailsStats } from "../components/repo-details-stats.component";
import { RepoIssuesList } from "../components/repo-issues-list.component";

interface RepoDetailsViewProps {
  repoDetails: GithubRepoDetails | undefined;
  issues: GithubIssue[];
  isLoading: boolean;
  error: Error | null;
}

export const RepoDetailsView = ({
  repoDetails,
  issues,
  isLoading,
  error,
}: RepoDetailsViewProps) => (
  <>
    <RepoDetailsHeader />
    <div className="w-full flex justify-center mt-4 sm:mt-6 md:mt-8">
      <div className="w-full max-w-7xl px-4 sm:px-6 md:px-12 lg:px-24 py-4 sm:py-6 md:py-8">
        {isLoading && <p>Loading repository details…</p>}
        {error && <p>Failed to load repository details.</p>}
        {!isLoading && !error && repoDetails && (
          <>
            <RepoDetailsOverview repo={repoDetails} />
            <div className="mt-6 sm:mt-8">
              <RepoDetailsStats repo={repoDetails} />
            </div>
            <div className="mt-6 sm:mt-8">
              <RepoIssuesList issues={issues} />
            </div>
          </>
        )}
      </div>
    </div>
  </>
);
