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
	const { username, activeTab, setActiveTab, selectRepo, selectedRepo } =
		useGithubUiStore();

	const repos = useUserRepos(username);
	const starred = useUserStarred(username, activeTab === "starred");
	const details = useRepoDetails(selectedRepo?.owner, selectedRepo?.name);

	const list = activeTab === "starred" ? starred.data : repos.data;

	return (
		<main style={{ padding: 24 }}>
			<h1>GitHub Debug</h1>

			{/* Tabs */}
			<div style={{ marginBottom: 16 }}>
				<button type="button" onClick={() => setActiveTab("repositories")}>
					Repos
				</button>
				<button type="button" onClick={() => setActiveTab("starred")}>
					Starred
				</button>
			</div>

			{/* Loading / Error */}
			{repos.isLoading && activeTab === "repositories" && <p>Loading repos…</p>}
			{starred.isLoading && activeTab === "starred" && <p>Loading starred…</p>}

			{repos.error && <p>Error repos</p>}
			{starred.error && <p>Error starred</p>}

			{/* List */}
			<ul>
				{list?.map((repo) => (
					<li key={repo.id}>
						<button
							onClick={() =>
								selectRepo({
									owner: repo.owner.login,
									name: repo.name,
								})
							}
							type="button"
						>
							{repo.full_name}
						</button>
					</li>
				))}
			</ul>

			{/* Details */}
			<hr />
			<h2>Details</h2>

			{details.isLoading && <p>Loading details…</p>}
			{details.error && <p>Error details</p>}

			{details.data && <pre>{JSON.stringify(details.data, null, 2)}</pre>}
		</main>
	);
}
