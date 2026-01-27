"use client";

import Image from "next/image";
import { useState } from "react";

import type { GithubUserProfile } from "@/src/core/github/github.types";

interface UserProfileLinksProps {
	profile: GithubUserProfile | undefined;
}

const getLinks = (profile: GithubUserProfile | undefined) => {
  if (!profile) {
    return [];
  }

  return [
    {
      url: profile.company
        ? `https://github.com/${profile.company.replace(/^@/, "")}`
        : profile.html_url,
      icon: "/assets/vectors/building.svg",
      w: 14,
      h: 14,
      label: profile.company || profile.login,
    },
    {
      url: profile.location
        ? `https://maps.google.com/?q=${encodeURIComponent(profile.location)}`
        : null,
      icon: "/assets/vectors/pin.svg",
      w: 14,
      h: 14,
      label: profile.location || "",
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
  ].filter((link) => link.url && link.label);
};

export const UserProfileLinks = ({ profile }: UserProfileLinksProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const links = getLinks(profile);

  if (links.length === 0) {
    return null;
  }

  return (
    <>
      <div className="md:hidden w-full mt-4">
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full flex flex-col items-center py-2 text-blue-600 hover:text-blue-700"
        >
          <span className="text-sm font-medium">Informações Adicionais</span>
          <div
            className={`mt-1 transition-transform ${isExpanded ? "rotate-180" : ""}`}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-blue-600"
            >
              <path
                d="M6 9L12 15L18 9"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </button>

        {isExpanded && (
          <div className="mt-2 bg-gray-50 rounded-lg p-3 space-y-3">
            {links.map((link) => (
              <a
                key={link.url}
                className="flex items-center gap-2 text-sm text-gray-700 hover:text-blue-600"
                href={link.url || "#"}
                target="_blank"
                rel="noreferrer"
              >
                <Image
                  src={link.icon}
                  alt=""
                  width={link.w}
                  height={link.h}
                  className="h-4 w-4 shrink-0"
                />
                <span>{link.label}</span>
              </a>
            ))}
          </div>
        )}
      </div>

      <nav className="hidden md:block my-4 sm:my-5 w-full space-y-2 sm:space-y-3 text-left">
        {links.map((link) => (
          <a
            key={link.url}
            className="flex items-center gap-2 mb-2 sm:mb-3 mt-1 text-xs sm:text-sm text-blue-600 hover:underline"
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
    </>
  );
};
