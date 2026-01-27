import { GithubUserProfile } from "@/src/core/github/github.types";
import { UserProfileAvatar } from "./user-profile-avatar.component";
import { UserProfileInfo } from "./user-profile-info.component";
import { UserProfileLinks } from "./user-profile-links.component";

interface UserProfileSidebarProps {
	profile: GithubUserProfile | undefined;
	username: string;
	onUsernameChange: (username: string) => void;
	isLoading: boolean;
	error: Error | null;
}

export const UserProfileSidebar = ({
	profile,
	username,
	onUsernameChange,
	isLoading,
	error,
}: UserProfileSidebarProps) => {
	return (
		<aside className="md:pt-2">
			<div className="flex flex-col items-center text-center">
				<UserProfileAvatar profile={profile} username={username} />

				<UserProfileInfo profile={profile} username={username} />

				{isLoading && (
					<p className="mt-2 text-xs text-zinc-500">Loading profile…</p>
				)}
				{error && (
					<p className="mt-2 text-xs text-red-600">Failed to load profile.</p>
				)}

				<UserProfileLinks profile={profile} />
			</div>
		</aside>
	);
};
