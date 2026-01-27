"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";

import type { GithubRepoListItem } from "@/src/core/github/github.types";
import { useGithubUiStore } from "@/src/core/store/github-ui.store";

const TYPE_OPTIONS = [
  { value: "all", label: "All" },
  { value: "only", label: "Forks" },
  { value: "exclude", label: "Sources" },
] as const;

interface ProfileFilterButtonsProps {
	repositories?: GithubRepoListItem[];
}

export const ProfileFilterButtons = ({
  repositories = [],
}: ProfileFilterButtonsProps) => {
  const { filters, setFilters } = useGithubUiStore();

  const [typeOpen, setTypeOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const typeRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  const langs = useMemo(() => {
    const set = new Set<string>();
    repositories.forEach((repo) => {
      if (repo.language) {
        set.add(repo.language);
      }
    });
    return Array.from(set).sort();
  }, [repositories]);

  useEffect(() => {
    const onOutsideClick = (e: MouseEvent) => {
      if (typeRef.current && !typeRef.current.contains(e.target as Node)) {
        setTypeOpen(false);
      }
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };

    document.addEventListener("mousedown", onOutsideClick);
    return () => document.removeEventListener("mousedown", onOutsideClick);
  }, []);

  const onTypeSelect = (value: string) => {
    setFilters({ fork: value as "all" | "only" | "exclude" });
    setTypeOpen(false);
  };

  const onLangSelect = (lang: string | null) => {
    setFilters({ language: lang });
    setLangOpen(false);
  };

  const typeLabel = TYPE_OPTIONS.find((opt) => opt.value === filters.fork)?.label || "Type";
  const langLabel = filters.language || "Language";

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <div ref={typeRef} className="relative">
        <button
          type="button"
          onClick={() => {
            setTypeOpen(!typeOpen);
            setLangOpen(false);
          }}
          className="flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 text-xs font-medium text-white min-w-[85px] sm:w-[105px] h-7 sm:h-[28px]"
          style={{
            borderRadius: "var(--radius-filter)",
            background:
							"linear-gradient(to right, var(--brand-blue-dark), var(--brand-blue-light))",
          }}
        >
          <Image
            src="/assets/vectors/chevron-down.svg"
            alt="Type filter"
            width={12}
            height={12}
            className="h-3 w-3"
          />
          {typeLabel}
        </button>

        {typeOpen && (
          <div className="absolute left-0 sm:right-0 top-full z-50 mt-1 w-40 rounded-md bg-white shadow-lg border border-gray-200">
            <div className="flex items-center justify-between px-5 py-2 border-b border-gray-200">
              <span className="text-sm text-gray-700">Select type</span>
              <button
                type="button"
                onClick={() => setTypeOpen(false)}
                className="text-gray-500 hover:text-gray-700 text-lg leading-none"
                style={{ padding: "0", width: "20px", height: "20px" }}
              >
								×
              </button>
            </div>

            <div>
              {TYPE_OPTIONS.map((option, index) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => onTypeSelect(option.value)}
                  className={`w-full flex items-center text-left text-sm text-gray-700 hover:bg-gray-50 py-2 px-5 ${
                    index > 0 ? "border-t border-gray-200" : ""
                  }`}
                >
                  {filters.fork === option.value && (
                    <span
                      className="text-black font-bold"
                      style={{ marginRight: "8px" }}
                    >
											✓
                    </span>
                  )}
                  <span
                    style={{
                      marginLeft: filters.fork === option.value ? "0" : "28px",
                    }}
                  >
                    {option.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      <div ref={langRef} className="relative">
        <button
          type="button"
          onClick={() => {
            setLangOpen(!langOpen);
            setTypeOpen(false);
          }}
          className="flex items-center justify-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1 text-xs font-medium text-white min-w-[110px] sm:w-[145px] h-7 sm:h-[28px]"
          style={{
            borderRadius: "var(--radius-filter)",
            background:
							"linear-gradient(to right, var(--brand-blue-dark), var(--brand-blue-light))",
          }}
        >
          <Image
            src="/assets/vectors/chevron-down.svg"
            alt="Language filter"
            width={12}
            height={12}
            className="h-3 w-3"
          />
          {langLabel}
        </button>

        {langOpen && (
          <div className="absolute left-0 sm:right-0 top-full z-50 mt-1 max-h-60 w-48 overflow-y-auto rounded-md bg-white shadow-lg border border-gray-200">
            <div className="flex items-center justify-between px-5 py-2 border-b border-gray-200 sticky top-0 bg-white">
              <span className="text-sm text-gray-700">Select language</span>
              <button
                type="button"
                onClick={() => setLangOpen(false)}
                className="text-gray-500 hover:text-gray-700 text-lg leading-none"
                style={{ padding: "0", width: "20px", height: "20px" }}
              >
								×
              </button>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onLangSelect(null)}
                className="w-full flex items-center text-left text-sm text-gray-700 hover:bg-gray-50 py-2 px-5"
              >
                {!filters.language && (
                  <span
                    className="text-black font-bold"
                    style={{ marginRight: "8px" }}
                  >
										✓
                  </span>
                )}
                <span style={{ marginLeft: !filters.language ? "0" : "28px" }}>
									All
                </span>
              </button>
              {langs.map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => onLangSelect(lang)}
                  className="w-full flex items-center text-left text-sm text-gray-700 hover:bg-gray-50 py-2 px-5 border-t border-gray-200"
                >
                  {filters.language === lang && (
                    <span
                      className="text-black font-bold"
                      style={{ marginRight: "8px" }}
                    >
											✓
                    </span>
                  )}
                  <span
                    style={{
                      marginLeft: filters.language === lang ? "0" : "28px",
                    }}
                  >
                    {lang}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
