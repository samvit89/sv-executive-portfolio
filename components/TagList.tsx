type TagListProps = {
  items: string[];
  tone?: "blue" | "green";
};

export function TagList({ items, tone = "blue" }: TagListProps) {
  const toneClass =
    tone === "green"
      ? "border-signal/30 bg-signal/10 text-ink"
      : "border-executiveBlue/20 bg-executiveBlue/5 text-executiveBlue";

  return (
    <div className="flex flex-wrap gap-3">
      {items.map((item) => (
        <span key={item} className={`rounded-full border px-4 py-2 text-sm font-medium ${toneClass}`}>
          {item}
        </span>
      ))}
    </div>
  );
}
