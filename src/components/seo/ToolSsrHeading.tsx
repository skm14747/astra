/**
 * Always-present document H1 for client-rendered tool pages.
 * Keeps h1_count ≥ 1 in raw HTML for crawlers that do not wait on hydration.
 */
export default function ToolSsrHeading({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <header className="mx-auto max-w-5xl px-4 sm:px-6 pt-8 pb-2">
      <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">{title}</h1>
      {subtitle ? <p className="text-zinc-400 mt-1">{subtitle}</p> : null}
    </header>
  );
}
