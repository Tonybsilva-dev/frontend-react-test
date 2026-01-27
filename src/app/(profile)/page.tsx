import type { Metadata } from "next";

import { RepoListContainer } from "@/src/domain/repositories";

export const metadata: Metadata = {
  title: "Repositories",
  description: "Repositories",
};

export default function RepositoriesPage() {
  return <RepoListContainer />;
}
