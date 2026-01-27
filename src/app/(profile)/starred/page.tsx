import type { Metadata } from "next";

import { StarredListContainer } from "@/src/domain/starred";

export const metadata: Metadata = {
  title: "Starred Repositories",
  description: "Starred Repositories.",
};

export default function StarredPage() {
  return <StarredListContainer />;
}
