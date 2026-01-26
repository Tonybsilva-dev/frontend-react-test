"use client";

import { useMemo } from "react";

import { useGithubUiStore } from "@/src/core/store/github-ui.store";
import {
	useRepoDetails,
	useUserStarred,
} from "@/src/core/github/github.queries";

function matchesQuery(
	repo: { name: string; full_name: string; description: string | null },
	q: string,
) {
	const query = q.trim().toLowerCase();
	if (!query) return true;

	return (
		repo.name.toLowerCase().includes(query) ||
		repo.full_name.toLowerCase().includes(query) ||
		(repo.description?.toLowerCase().includes(query) ?? false)
	);
}

export default function StarredPage() {
	const { username, submittedQuery, selectRepo, selectedRepo } =
		useGithubUiStore();

	const starredQuery = useUserStarred(username, true);
	const detailsQuery = useRepoDetails(selectedRepo?.owner, selectedRepo?.name);

	const filtered = useMemo(() => {
		const list = starredQuery.data ?? [];
		return list.filter((r) => matchesQuery(r, submittedQuery));
	}, [starredQuery.data, submittedQuery]);

	return (
		<section className="flex gap-6">
			<div className="flex-1">
				{starredQuery.isLoading && <p>Loading starred…</p>}
				{starredQuery.error && <p>Failed to load starred.</p>}

				<ul className="space-y-3">
					{filtered.map((repo) => (
						<li key={repo.id}>
							<button
								type="button"
								onClick={() =>
									selectRepo({ owner: repo.owner.login, name: repo.name })
								}
								className="w-full rounded-lg border border-zinc-200 bg-white p-4 text-left shadow-sm transition hover:border-zinc-300 hover:shadow"
							>
								<div className="flex items-start justify-between gap-4">
									<div className="min-w-0">
										<p className="truncate text-sm font-semibold text-blue-700">
											{repo.name}
										</p>
										{repo.description ? (
											<p className="mt-1 line-clamp-2 text-sm text-zinc-600">
												{repo.description}
											</p>
										) : (
											<p className="mt-1 text-sm text-zinc-400">
												No description
											</p>
										)}
									</div>

									<div className="shrink-0 text-xs text-zinc-500">
										Updated{" "}
										{new Date(repo.updated_at).toLocaleDateString("pt-BR")}
									</div>
								</div>

								<div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-zinc-600">
									{repo.language ? (
										<span className="inline-flex items-center gap-2">
											<span className="h-2 w-2 rounded-full bg-zinc-700" />
											{repo.language}
										</span>
									) : (
										<span className="text-zinc-400">Unknown language</span>
									)}

									<span className="inline-flex items-center gap-1">
										<span aria-hidden>★</span>
										{repo.stargazers_count}
									</span>

									<span className="inline-flex items-center gap-1">
										<span aria-hidden>⑂</span>
										{repo.forks_count}
									</span>

									{repo.fork ? (
										<span className="rounded-full bg-zinc-100 px-2 py-0.5 text-zinc-600">
											Fork
										</span>
									) : null}

									{repo.archived ? (
										<span className="rounded-full bg-amber-50 px-2 py-0.5 text-amber-700">
											Archived
										</span>
									) : null}
								</div>
							</button>
						</li>
					))}
				</ul>

				{!starredQuery.isLoading && filtered.length === 0 && (
					<p className="text-sm text-zinc-500">
						No starred repositories found.
					</p>
				)}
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
