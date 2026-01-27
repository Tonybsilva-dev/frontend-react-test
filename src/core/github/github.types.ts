export interface GithubOwner {
	login: string;
	avatar_url: string;
	html_url: string;
}

export interface GithubRepoListItem {
	id: number;
	name: string;
	full_name: string;
	description: string | null;
	language: string | null;

	stargazers_count: number;
	forks_count: number;

	updated_at: string;
	html_url: string;

	owner: GithubOwner;

	fork: boolean;
	archived: boolean;
}

export interface GithubUserProfile {
	login: string;
	name: string | null;

	avatar_url: string;
	html_url: string;

	bio: string | null;
	company: string | null;
	location: string | null;
	blog: string | null;
	twitter_username: string | null;

	followers: number;
	following: number;
	public_repos: number;
	public_gists: number;
}

export type GithubRepoDetails = GithubRepoListItem & {
	open_issues_count: number;
	watchers_count: number;
	default_branch: string;
	homepage: string | null;
};

export interface GithubIssueUser {
	login: string;
	avatar_url: string;
}

export interface GithubIssue {
	id: number;
	number: number;
	title: string;
	user: GithubIssueUser;
	state: string;
	created_at: string;
	updated_at: string;
}

export interface GithubApiError extends Error {
	status: number;
	documentation_url?: string;
}
