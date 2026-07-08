export function SectionHeader({ title, description }: { title: string; description?: string }) {
  return (
    <div>
      <h2 className="font-serif text-2xl font-semibold text-ink">{title}</h2>
      {description ? <p className="mt-1 text-sm text-muted">{description}</p> : null}
    </div>
  );
}
