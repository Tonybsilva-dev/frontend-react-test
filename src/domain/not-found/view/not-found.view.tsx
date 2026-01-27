"use client";

import Link from "next/link";

export const NotFoundView = () => (
  <main className="min-h-screen w-full bg-white flex items-center justify-center px-4">
    <section className="w-full max-w-7xl flex flex-col items-center text-center">
      <p className="text-xs sm:text-sm font-medium tracking-wide text-zinc-500 mb-2 uppercase">
				erro 404
      </p>
      <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-zinc-900 mb-3">
				Página não encontrada.
      </h1>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-md bg-brand-black px-4 py-2.5 text-sm font-medium text-brand-white shadow-sm hover:bg-zinc-900 transition-colors"
        >
					Voltar para os repositórios
        </Link>
        <button
          type="button"
          onClick={() => window.history.back()}
          className="inline-flex items-center justify-center rounded-md border border-zinc-200 px-4 py-2.5 text-sm font-medium text-zinc-700 hover:bg-zinc-50 transition-colors"
        >
					Voltar para página anterior
        </button>
      </div>
    </section>
  </main>
);
