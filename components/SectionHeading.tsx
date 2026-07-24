interface Props {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
}

export default function SectionHeading({ eyebrow, title, description, align = "center" }: Props) {
  return (
    <div className={`mx-auto max-w-2xl ${align === "center" ? "text-center" : "text-left"}`}>
      {eyebrow && (
        <span className="text-xs font-semibold uppercase tracking-[0.14em] text-clay-500">
          {eyebrow}
        </span>
      )}
      <h2 className="mt-3 text-balance font-display text-3xl font-medium tracking-tight text-ink-900 sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-balance text-base leading-relaxed text-ink-500">{description}</p>
      )}
    </div>
  );
}
