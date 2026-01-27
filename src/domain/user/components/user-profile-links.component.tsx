import Image from "next/image";
import type { GithubUserProfile } from "@/src/core/github/github.types";

interface UserProfileLinksProps {
	profile: GithubUserProfile | undefined;
}

interface LinkConfig {
	url: string | null;
	icon: string;
	iconWidth: number;
	iconHeight: number;
	iconAlt: string;
	label: string;
}

export const UserProfileLinks = ({ profile }: UserProfileLinksProps) => {
	if (!profile) return null;

	const links: LinkConfig[] = [
		{
			url: profile.html_url,
			icon: "/assets/vectors/building.svg",
			iconWidth: 14,
			iconHeight: 14,
			iconAlt: "GitHub profile",
			label: profile.login,
		},
		{
			url: profile.blog,
			icon: "/assets/vectors/chain.svg",
			iconWidth: 16,
			iconHeight: 16,
			iconAlt: "Website link",
			label: profile.blog || "",
		},
		{
			url: profile.twitter_username
				? `https://twitter.com/${profile.twitter_username}`
				: null,
			icon: "/assets/vectors/instagram.svg",
			iconWidth: 16,
			iconHeight: 16,
			iconAlt: "Social media profile",
			label: profile.twitter_username ? `@${profile.twitter_username}` : "",
		},
	];

	const validLinks = links.filter((link) => link.url);

	if (validLinks.length === 0) return null;

	return (
		<nav
			className="mt-5 w-full space-y-5 text-left"
			style={{ marginBottom: "20px", marginTop: "20px" }}
		>
			{validLinks.map((link) => (
				<a
					key={link.url}
					className="flex items-center gap-2 text-sm text-blue-600 hover:underline"
					href={link.url || "#"}
					target="_blank"
					rel="noreferrer"
					style={{ marginBottom: "12px", marginTop: "4px" }}
				>
					<Image
						src={link.icon}
						alt={link.iconAlt}
						width={link.iconWidth}
						height={link.iconHeight}
						className="h-4 w-4"
						style={{ marginRight: "4px" }}
					/>
					{link.label}
				</a>
			))}
		</nav>
	);
};
