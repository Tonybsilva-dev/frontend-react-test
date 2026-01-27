import { create } from "zustand";

export type GithubTab = "repositories" | "starred";
export type RepoSort = "updated" | "stars" | "name";
export type SortDirection = "asc" | "desc";
export type TriFilter = "all" | "only" | "exclude";

export interface RepoFilters {
	sort: RepoSort;
	direction: SortDirection;
	fork: TriFilter;
	archived: TriFilter;
	language: string | null;
}

export interface SelectedRepo {
	owner: string;
	name: string;
}

interface UiState {
	username: string;
	activeTab: GithubTab;

	searchInput: string;
	submittedQuery: string;

	filters: RepoFilters;

	selectedRepo: SelectedRepo | null;

	setUsername: (username: string) => void;
	setActiveTab: (tab: GithubTab) => void;

	setSearchInput: (value: string) => void;
	submitSearch: () => void;

	setFilters: (patch: Partial<RepoFilters>) => void;
	clearFilters: () => void;

	selectRepo: (repo: SelectedRepo) => void;
	clearSelectedRepo: () => void;
}

const defaultFilters: RepoFilters = {
  sort: "updated",
  direction: "desc",
  fork: "all",
  archived: "all",
  language: null,
};

export const useGithubUiStore = create<UiState>((set, get) => ({
  username: "gabrielscordeiro",
  activeTab: "repositories",

  searchInput: "",
  submittedQuery: "",

  filters: defaultFilters,

  selectedRepo: null,

  setUsername: (username) => set({ username: username.trim() }),
  setActiveTab: (tab) => set({ activeTab: tab }),

  setSearchInput: (value) => set({ searchInput: value }),
  submitSearch: () => set({ submittedQuery: get().searchInput.trim() }),

  setFilters: (patch) =>
    set((state) => ({ filters: { ...state.filters, ...patch } })),
  clearFilters: () => set({ filters: defaultFilters }),

  selectRepo: (repo) => set({ selectedRepo: repo }),
  clearSelectedRepo: () => set({ selectedRepo: null }),
}));
