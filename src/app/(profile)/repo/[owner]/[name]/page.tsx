import type { Metadata } from "next";

import { RepoDetailsContainer } from "@/src/domain/repositories";

type RepoDetailsPageProps = {
  params: {
    owner: string;
    name: string;
  };
};

export function generateMetadata({ params }: RepoDetailsPageProps): Metadata {
  const owner = params?.owner;
  const name = params?.name;

  if (!owner || !name) {
    return {
      title: "Repository details",
      description: "Details and issues for the selected repository.",
    };
  }

  return {
    title: `${owner}/${name} – Repository details`,
    description: `Details and issues for the repository ${owner}/${name}.`,
  };
}

export default function RepoDetailsPage() {
  return <RepoDetailsContainer />;
}

