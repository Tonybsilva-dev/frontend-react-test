const BASE = "https://api.github.com";

export const githubEndpoints = {
	userRepos: (username: string) =>
		`${BASE}/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated&direction=desc`,

	userStarred: (username: string) =>
		`${BASE}/users/${encodeURIComponent(username)}/starred?per_page=100&sort=updated&direction=desc`,

	userProfile: (username: string) =>
		`${BASE}/users/${encodeURIComponent(username)}`,

	repoDetails: (owner: string, repo: string) =>
		`${BASE}/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
} as const;
