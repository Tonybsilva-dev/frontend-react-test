interface RepoDetailsPanelProps {
	isLoading: boolean;
	error: Error | null;
	data: unknown;
}

export const RepoDetailsPanel = ({
  isLoading,
  error,
  data,
}: RepoDetailsPanelProps) => {
  const detailsJson = data != null ? JSON.stringify(data, null, 2) : null;

  return (
    <aside className="max-w-full" style={{ width: "var(--width-details-panel)" }}>
      {isLoading && <p>Loading details…</p>}
      {error && <p>Failed to load details.</p>}
      {detailsJson != null && (
        <pre className="whitespace-pre-wrap wrap-break-word text-xs">
          {detailsJson}
        </pre>
      )}
    </aside>
  );
};
