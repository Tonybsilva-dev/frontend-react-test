"use client";

import { useRepoDetails, useUserStarred } from "../../../core/github";
import { useGithubUiStore } from "../../../core/store/github-ui.store";

export default function StarredPage() {
	const { username, selectRepo, selectedRepo } = useGithubUiStore();

	const starredQuery = useUserStarred(username, true);
	const detailsQuery = useRepoDetails(selectedRepo?.owner, selectedRepo?.name);

	return (
		<section className="flex gap-6">
			<div className="flex-1">
				{starredQuery.isLoading && <p>Loading starred…</p>}
				{starredQuery.error && <p>Failed to load starred.</p>}

				<ul className="space-y-2">
					{starredQuery.data?.map((repo) => (
						<li key={repo.id}>
							<button
								type="button"
								className="text-left hover:underline"
								onClick={() =>
									selectRepo({ owner: repo.owner.login, name: repo.name })
								}
							>
								{repo.full_name}
							</button>
						</li>
					))}
				</ul>
			</div>

			<aside className="w-[420px] max-w-full">
				{detailsQuery.isLoading && <p>Loading details…</p>}
				{detailsQuery.error && <p>Failed to load details.</p>}
				{detailsQuery.data && (
					<pre className="whitespace-pre-wrap break-words text-xs">
						{JSON.stringify(detailsQuery.data, null, 2)}
					</pre>
				)}
			</aside>
		</section>
	);
}
