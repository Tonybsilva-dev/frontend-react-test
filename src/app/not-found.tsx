import type { Metadata } from "next";

import { NotFoundContainer } from "@/src/domain/not-found";

export const metadata: Metadata = {
  title: "Página não encontrada",
  description: "Página não encontrada",
};

export default function NotFound() {
  return <NotFoundContainer />;
}
