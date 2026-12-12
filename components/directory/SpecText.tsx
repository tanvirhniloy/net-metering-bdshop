/**
 * Renders the "basic information" cell. If every line looks like "Label: value" it is shown as a tidy
 * two-column list, otherwise the text is shown as written (line breaks from Excel are kept).
 */
export function SpecText({ text, compact = false }: { text: string; compact?: boolean }) {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const pairs = lines.map((l) => l.match(/^([^:]{1,40}):\s*(.+)$/));

  if (lines.length > 0 && pairs.every(Boolean)) {
    return (
      <dl className={compact ? "space-y-1 text-xs" : "grid gap-x-8 md:grid-cols-2"}>
        {pairs.map((m, i) => (
          <div
            key={i}
            className={
              compact
                ? "grid grid-cols-[minmax(0,5.5rem)_1fr] gap-2"
                : "grid grid-cols-[minmax(0,9rem)_1fr] gap-3 border-b border-line py-1.5 text-sm md:grid-cols-[minmax(0,11rem)_1fr]"
            }
          >
            <dt className="text-muted">{m![1].trim()}</dt>
            <dd className="[overflow-wrap:anywhere]">{m![2].trim()}</dd>
          </div>
        ))}
      </dl>
    );
  }
  return <p className={`whitespace-pre-line [overflow-wrap:anywhere] ${compact ? "text-xs" : "text-sm"}`}>{text}</p>;
}
