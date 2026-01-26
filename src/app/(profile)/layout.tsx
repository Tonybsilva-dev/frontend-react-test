"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ReactNode, FormEvent } from "react";
import { useGithubUiStore } from "@/src/core/store/github-ui.store";
import { useUserProfile } from "@/src/core/github";

export default function ProfileLayout({ children }: { children: ReactNode }) {
	const pathname = usePathname();

	const { username, setUsername, searchInput, setSearchInput, submitSearch } =
		useGithubUiStore();

	const isRepos = pathname === "/";
	const isStarred = pathname.startsWith("/starred");

	const profileQuery = useUserProfile(username);
	const profile = profileQuery.data;

	function onSubmit(e: FormEvent) {
		e.preventDefault();
		submitSearch();
	}

	return (
		<div className="min-h-screen bg-white">
			{/* Top bar */}
			<header className="bg-zinc-900 text-white">
				<div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4">
					<Image
						src="/github-logo.svg"
						alt="GitHub"
						width={24}
						height={24}
						priority
					/>
					<span className="text-sm font-medium">GitHub</span>
					<span className="text-sm text-zinc-300">/</span>
					<span className="text-sm text-zinc-300">Profile</span>
				</div>
			</header>

			<div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-8 md:grid-cols-[260px_1fr]">
				{/* Sidebar */}
				<aside className="md:pt-2">
					<div className="flex flex-col items-center text-center">
						<div className="h-24 w-24 overflow-hidden rounded-full bg-zinc-200">
							{profile?.avatar_url ? (
								// Using plain img to avoid Next remote image config during the test
								// (you can switch to next/image later)
								<img
									src={profile.avatar_url}
									alt={profile.name ?? profile.login}
									className="h-full w-full object-cover"
								/>
							) : null}
						</div>

						<h2 className="mt-4 text-lg font-semibold text-zinc-900">
							{profile?.name ?? username ?? "—"}
						</h2>
						<p className="mt-1 text-sm text-zinc-500">
							{profile?.login ?? "GitHub user"}
						</p>

						{profileQuery.isLoading && (
							<p className="mt-2 text-xs text-zinc-500">Loading profile…</p>
						)}
						{profileQuery.error && (
							<p className="mt-2 text-xs text-red-600">
								Failed to load profile.
							</p>
						)}

						{profile?.bio ? (
							<p className="mt-3 text-sm text-zinc-600">{profile.bio}</p>
						) : null}

						{(profile?.company || profile?.location) && (
							<p className="mt-2 text-xs text-zinc-500">
								{[profile.company, profile.location]
									.filter(Boolean)
									.join(" • ")}
							</p>
						)}

						<div className="mt-5 w-full">
							<label
								htmlFor="username"
								className="block text-left text-xs font-medium text-zinc-600"
							>
								Username
							</label>
							<input
								value={username}
								id="username"
								onChange={(e) => setUsername(e.target.value)}
								className="mt-1 w-full rounded-md border border-zinc-200 px-3 py-2 text-sm outline-none ring-0 focus:border-zinc-400"
								placeholder="octocat"
							/>
							<p className="mt-2 text-xs text-zinc-500">
								Dica: pressione Enter na busca para aplicar.
							</p>
						</div>

						<nav className="mt-6 w-full space-y-2 text-left">
							{profile?.html_url ? (
								<a
									className="block text-sm text-blue-600 hover:underline"
									href={profile.html_url}
									target="_blank"
									rel="noreferrer"
								>
									{profile.login}
								</a>
							) : null}

							{profile?.blog ? (
								<a
									className="block text-sm text-blue-600 hover:underline"
									href={profile.blog}
									target="_blank"
									rel="noreferrer"
								>
									{profile.blog}
								</a>
							) : null}

							{profile?.twitter_username ? (
								<a
									className="block text-sm text-blue-600 hover:underline"
									href={`https://twitter.com/${profile.twitter_username}`}
									target="_blank"
									rel="noreferrer"
								>
									@{profile.twitter_username}
								</a>
							) : null}
						</nav>
					</div>
				</aside>

				{/* Main */}
				<main>
					{/* Tabs */}
					<div className="flex items-end gap-6 border-b border-zinc-200 pb-2">
						<Link
							href="/"
							className={
								"flex items-center gap-2 border-b-2 pb-2 text-sm font-medium " +
								(isRepos
									? "border-orange-500 text-zinc-900"
									: "border-transparent text-zinc-500 hover:text-zinc-800")
							}
						>
							<span>Repositories</span>
						</Link>

						<Link
							href="/starred"
							className={
								"flex items-center gap-2 border-b-2 pb-2 text-sm font-medium " +
								(isStarred
									? "border-orange-500 text-zinc-900"
									: "border-transparent text-zinc-500 hover:text-zinc-800")
							}
						>
							<span>Starred</span>
						</Link>
					</div>

					{/* Search + Filters row */}
					<div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
						<form onSubmit={onSubmit} className="relative w-full sm:max-w-md">
							<input
								value={searchInput}
								onChange={(e) => setSearchInput(e.target.value)}
								placeholder="Search Here"
								className="w-full rounded-md border border-zinc-200 px-3 py-2 pr-10 text-sm outline-none focus:border-zinc-400"
							/>
							<button
								type="submit"
								className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-zinc-500 hover:text-zinc-800"
								aria-label="Apply search"
							>
								Enter
							</button>
						</form>

						<div className="flex items-center gap-3">
							<button
								type="button"
								className="rounded-full bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-700"
							>
								Type
							</button>
							<button
								type="button"
								className="rounded-full bg-blue-600 px-4 py-2 text-xs font-medium text-white hover:bg-blue-700"
							>
								Language
							</button>
						</div>
					</div>

					<div className="mt-6">{children}</div>
				</main>
			</div>
		</div>
	);
}
