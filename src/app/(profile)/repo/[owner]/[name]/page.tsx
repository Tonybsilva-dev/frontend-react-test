import type { Metadata } from "next";

import { RepoDetailsContainer } from "@/src/domain/repositories";

export const metadata: Metadata = {
  title: "Repository Details",
  description: "Repository Details",
};

export default function RepoDetailsPage() {
  return <RepoDetailsContainer />;
}
