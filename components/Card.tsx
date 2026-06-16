type CardProps = {
  title?: string;
  children?: React.ReactNode;
  compact?: boolean;
};

export function Card({ title, children, compact = false }: CardProps) {
  return (
    <article className={`min-w-0 rounded-lg border border-line bg-white/95 shadow-soft ${compact ? "p-5" : "p-6"}`}>
      {title ? <h3 className="break-words text-lg font-semibold leading-snug text-executiveBlue">{title}</h3> : null}
      {children ? <div className={title ? "mt-4" : ""}>{children}</div> : null}
    </article>
  );
}
