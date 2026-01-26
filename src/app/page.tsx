import { Metadata } from "next";
import { RepoListContainer } from "../features/repository-list";

export const metadata: Metadata = {
  title: "Repositories",
  description: "Repositories",
}

export default function Home() {
  return <RepoListContainer />
}
