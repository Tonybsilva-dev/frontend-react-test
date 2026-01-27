"use client";

import Link from "next/link";

export const RepoDetailsHeader = () => (
  <div className="w-full bg-gray-100 py-3">
    <div className="w-full flex justify-center">
      <div className="w-full max-w-7xl flex items-center justify-end px-4 sm:px-6 md:px-12 lg:px-24">
        <Link
          href="/"
          className="text-brand-black hover:text-zinc-600 text-sm"
        >
          &lt; Voltar
        </Link>
      </div>
    </div>
  </div>
);
