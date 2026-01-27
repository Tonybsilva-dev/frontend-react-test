"use client";

import type { ReactNode } from "react";

export default function RepoDetailsLayout({
  children,
}: {
	children: ReactNode;
}) {
  return <div className="w-full h-full bg-white">{children}</div>;
}
