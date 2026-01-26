"use client";

import { Metadata } from "next";
import { RepoListContainer } from "../features/repository-list";
import { useGithubUiStore } from "../core/store/github-ui.store";
import { useRepoDetails, useUserRepos, useUserStarred } from "../core/github";

// export const metadata: Metadata = {
//   title: "Repositories",
//   description: "Repositories",
// }

export default function DebugGithub() {
	const username = useGithubUiStore((s) => s.username);
	const activeTab = useGithubUiStore((s) => s.activeTab);
	const selectedRepo = useGithubUiStore((s) => s.selectedRepo);

	const repos = useUserRepos(username);
	const starred = useUserStarred(username, activeTab === "starred");
	const details = useRepoDetails(selectedRepo?.owner, selectedRepo?.name);

	return (
		<div>
			<p>repos: {repos.data?.length ?? 0}</p>
			<p>starred: {starred.data?.length ?? 0}</p>
			<p>details: {details.data?.full_name ?? "-"}</p>
		</div>
	);
}
