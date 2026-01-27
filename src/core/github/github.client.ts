import type { GithubApiError } from "./github.types";

function buildHeaders(): HeadersInit {
  const headers: HeadersInit = {
    Accept: "application/vnd.github+json",
  };

  const token = process.env.NEXT_PUBLIC_GITHUB_TOKEN?.trim();
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
}

async function parseGithubError(res: Response): Promise<GithubApiError> {
  let payload: any = null;

  try {
    payload = await res.json();
  } catch {}

  const err = new Error(
    payload?.message || `GitHub API error (${res.status})`,
  ) as GithubApiError;
  err.status = res.status;
  if (payload?.documentation_url) {err.documentation_url = payload.documentation_url;}
  return err;
}

export async function githubGet<T>(
  url: string,
  init?: RequestInit,
): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: {
      ...buildHeaders(),
      ...(init?.headers ?? {}),
    },
    cache: "no-store",
  });

  if (!res.ok) {
    throw await parseGithubError(res);
  }

  return res.json() as Promise<T>;
}
