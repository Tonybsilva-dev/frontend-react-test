import { GithubUserProfile } from "@/src/core/github/github.types";

interface UserProfileInfoProps {
	profile: GithubUserProfile | undefined;
	username: string;
}

export const UserProfileInfo = ({
	profile,
	username,
}: UserProfileInfoProps) => {
	return (
		<>
			<h2 className="mt-4 text-lg font-semibold text-brand-black">
				{profile?.name ?? username ?? "—"}
			</h2>
			{profile?.bio ? (
				<p className="mt-3 text-sm text-zinc-600">{profile.bio}</p>
			) : null}
		</>
	);
};
