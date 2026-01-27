import { GithubUserProfile } from "@/src/core/github/github.types";
import Image from "next/image";

interface UserProfileAvatarProps {
	profile: GithubUserProfile | undefined;
	username: string;
}

export const UserProfileAvatar = ({
	profile,
	username,
}: UserProfileAvatarProps) => {
	return (
		<div className="h-38 w-38 overflow-hidden rounded-full bg-zinc-200">
			{profile?.avatar_url ? (
				<Image
					src={profile.avatar_url}
					alt={profile.name ?? profile.login}
					width={150}
					height={150}
					className="h-full w-full object-cover"
				/>
			) : null}
		</div>
	);
};
