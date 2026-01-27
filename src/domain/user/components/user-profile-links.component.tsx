import Image from "next/image";

import type { GithubUserProfile } from "@/src/core/github/github.types";

interface UserProfileLinksProps {
	profile: GithubUserProfile | undefined;
}

export const UserProfileLinks = ({ profile }: UserProfileLinksProps) => {
  if (!profile) {return null;}

  const links = [
    {
      url: profile.html_url,
      icon: "/assets/vectors/building.svg",
      w: 14,
      h: 14,
      label: profile.login,
    },
    {
      url: profile.blog,
      icon: "/assets/vectors/chain.svg",
      w: 16,
      h: 16,
      label: profile.blog || "",
    },
    {
      url: profile.twitter_username
        ? `https://twitter.com/${profile.twitter_username}`
        : null,
      icon: "/assets/vectors/instagram.svg",
      w: 16,
      h: 16,
      label: profile.twitter_username ? `@${profile.twitter_username}` : "",
    },
  ].filter((link) => link.url);

  if (links.length === 0) {return null;}

  return (
    <nav className="my-5 w-full space-y-3 text-left">
      {links.map((link) => (
        <a
          key={link.url}
          className="flex items-center gap-2 mb-3 mt-1 text-sm text-blue-600 hover:underline"
          href={link.url || "#"}
          target="_blank"
          rel="noreferrer"
        >
          <Image
            src={link.icon}
            alt=""
            width={link.w}
            height={link.h}
            className="h-4 w-4 mr-1"
          />
          {link.label}
        </a>
      ))}
    </nav>
  );
};
