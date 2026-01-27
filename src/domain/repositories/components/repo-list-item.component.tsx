import Image from "next/image";
import type { GithubRepoListItem } from "@/src/core/github/github.types";

interface RepoListItemProps {
	repo: GithubRepoListItem;
	onSelect: (repo: { owner: string; name: string }) => void;
}

export const RepoListItem = ({ repo, onSelect }: RepoListItemProps) => {
	return (
		<li className="w-full">
			<button
				type="button"
				onClick={() => onSelect({ owner: repo.owner.login, name: repo.name })}
				className="w-full rounded-lg bg-brand-white p-4 text-left"
				style={{ paddingBottom: "12px", paddingTop: "12px" }}
			>
				<div className="flex items-start justify-between gap-4">
					<div className="min-w-0 flex-1">
						<p
							className="truncate font-light text-brand-black"
							style={{
								fontSize: "18px",
								lineHeight: "100%",
								letterSpacing: "0%",
							}}
						>
							<span>{repo.owner.login}</span>
							<span> / </span>
							<span className="text-blue-600 hover:underline">{repo.name}</span>
						</p>
						{repo.description ? (
							<p
								className="line-clamp-2 font-normal text-zinc-600"
								style={{
									marginTop: "6px",
									fontSize: "14px",
									lineHeight: "100%",
									letterSpacing: "0%",
								}}
							>
								{repo.description}
							</p>
						) : (
							<p
								className="font-normal text-zinc-400"
								style={{
									marginTop: "6px",
									fontSize: "14px",
									lineHeight: "100%",
									letterSpacing: "0%",
								}}
							>
								No description
							</p>
						)}
					</div>
				</div>

				<div
					className="mt-2.5 flex flex-wrap items-center gap-3 font-normal text-black"
					style={{
						fontSize: "14px",
						lineHeight: "100%",
						letterSpacing: "0%",
					}}
				>
					<span className="inline-flex items-center gap-1">
						<span aria-hidden>★</span>
						{repo.stargazers_count}
					</span>

					<span className="inline-flex items-center gap-1">
						<Image
							src="/assets/vectors/branch.svg"
							alt="Forks"
							width={20}
							height={20}
							className="h-5 w-5"
						/>
						{repo.forks_count}
					</span>

					{repo.fork ? (
						<span className="rounded-full bg-zinc-100 px-2 py-0.5 text-black">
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
	);
};
