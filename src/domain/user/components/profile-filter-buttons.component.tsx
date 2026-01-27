"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import Image from "next/image";
import { useGithubUiStore } from "@/src/core/store/github-ui.store";
import type { GithubRepoListItem } from "@/src/core/github/github.types";

const TYPE_OPTIONS = [
	{ value: "all", label: "All" },
	{ value: "only", label: "Forks" },
	{ value: "exclude", label: "Sources" },
] as const;

interface ProfileFilterButtonsProps {
	repositories?: GithubRepoListItem[];
}

export const ProfileFilterButtons = ({
	repositories = [],
}: ProfileFilterButtonsProps) => {
	const { filters, setFilters } = useGithubUiStore();

	const [typeOpen, setTypeOpen] = useState(false);
	const [languageOpen, setLanguageOpen] = useState(false);
	const typeRef = useRef<HTMLDivElement>(null);
	const languageRef = useRef<HTMLDivElement>(null);

	const availableLanguages = useMemo(() => {
		const languages = new Set<string>();
		repositories.forEach((repo) => {
			if (repo.language) {
				languages.add(repo.language);
			}
		});
		return Array.from(languages).sort();
	}, [repositories]);

	useEffect(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (typeRef.current && !typeRef.current.contains(event.target as Node)) {
				setTypeOpen(false);
			}
			if (
				languageRef.current &&
				!languageRef.current.contains(event.target as Node)
			) {
				setLanguageOpen(false);
			}
		};

		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	const handleTypeSelect = (value: string) => {
		setFilters({ fork: value as "all" | "only" | "exclude" });
		setTypeOpen(false);
	};

	const handleLanguageSelect = (language: string | null) => {
		setFilters({ language });
		setLanguageOpen(false);
	};

	const getTypeLabel = () => {
		const option = TYPE_OPTIONS.find((opt) => opt.value === filters.fork);
		return option?.label || "Type";
	};

	const getLanguageLabel = () => {
		return filters.language || "Language";
	};

	return (
		<div className="flex items-center gap-3">
			<div ref={typeRef} className="relative">
				<button
					type="button"
					onClick={() => {
						setTypeOpen(!typeOpen);
						setLanguageOpen(false);
					}}
					className="flex items-center justify-center gap-1.5 px-2 py-1 text-xs font-medium text-white"
					style={{
						width: "105px",
						height: "28px",
						borderRadius: "var(--radius-filter)",
						background:
							"linear-gradient(to right, var(--brand-blue-dark), var(--brand-blue-light))",
					}}
				>
					<Image
						src="/assets/vectors/chevron-down.svg"
						alt="Type filter"
						width={12}
						height={12}
						className="h-3 w-3"
					/>
					{getTypeLabel()}
				</button>

				{typeOpen && (
					<div className="absolute right-0 top-full z-50 mt-1 w-40 rounded-md bg-white shadow-lg border border-gray-200">
						<div className="flex items-center justify-between px-5 py-2 border-b border-gray-200">
							<span className="text-sm text-gray-700">Select type</span>
							<button
								type="button"
								onClick={() => setTypeOpen(false)}
								className="text-gray-500 hover:text-gray-700 text-lg leading-none"
								style={{ padding: "0", width: "20px", height: "20px" }}
							>
								×
							</button>
						</div>

						<div>
							{TYPE_OPTIONS.map((option, index) => (
								<button
									key={option.value}
									type="button"
									onClick={() => handleTypeSelect(option.value)}
									className={`w-full flex items-center text-left text-sm text-gray-700 hover:bg-gray-50 py-2 px-5 ${
										index > 0 ? "border-t border-gray-200" : ""
									}`}
								>
									{filters.fork === option.value && (
										<span
											className="text-black font-bold"
											style={{ marginRight: "8px" }}
										>
											✓
										</span>
									)}
									<span
										style={{
											marginLeft: filters.fork === option.value ? "0" : "28px",
										}}
									>
										{option.label}
									</span>
								</button>
							))}
						</div>
					</div>
				)}
			</div>

			<div ref={languageRef} className="relative">
				<button
					type="button"
					onClick={() => {
						setLanguageOpen(!languageOpen);
						setTypeOpen(false);
					}}
					className="flex items-center justify-center gap-1.5 px-2 py-1 text-xs font-medium text-white"
					style={{
						width: "145px",
						height: "28px",
						borderRadius: "var(--radius-filter)",
						background:
							"linear-gradient(to right, var(--brand-blue-dark), var(--brand-blue-light))",
					}}
				>
					<Image
						src="/assets/vectors/chevron-down.svg"
						alt="Language filter"
						width={12}
						height={12}
						className="h-3 w-3"
					/>
					{getLanguageLabel()}
				</button>

				{languageOpen && (
					<div className="absolute right-0 top-full z-50 mt-1 max-h-60 w-48 overflow-y-auto rounded-md bg-white shadow-lg border border-gray-200">
						<div className="flex items-center justify-between px-5 py-2 border-b border-gray-200 sticky top-0 bg-white">
							<span className="text-sm text-gray-700">Select language</span>
							<button
								type="button"
								onClick={() => setLanguageOpen(false)}
								className="text-gray-500 hover:text-gray-700 text-lg leading-none"
								style={{ padding: "0", width: "20px", height: "20px" }}
							>
								×
							</button>
						</div>

						<div>
							<button
								type="button"
								onClick={() => handleLanguageSelect(null)}
								className="w-full flex items-center text-left text-sm text-gray-700 hover:bg-gray-50 py-2 px-5"
							>
								{!filters.language && (
									<span
										className="text-black font-bold"
										style={{ marginRight: "8px" }}
									>
										✓
									</span>
								)}
								<span style={{ marginLeft: !filters.language ? "0" : "28px" }}>
									All
								</span>
							</button>
							{availableLanguages.map((language) => (
								<button
									key={language}
									type="button"
									onClick={() => handleLanguageSelect(language)}
									className="w-full flex items-center text-left text-sm text-gray-700 hover:bg-gray-50 py-2 px-5 border-t border-gray-200"
								>
									{filters.language === language && (
										<span
											className="text-black font-bold"
											style={{ marginRight: "8px" }}
										>
											✓
										</span>
									)}
									<span
										style={{
											marginLeft: filters.language === language ? "0" : "28px",
										}}
									>
										{language}
									</span>
								</button>
							))}
						</div>
					</div>
				)}
			</div>
		</div>
	);
};
