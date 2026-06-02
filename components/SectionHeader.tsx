type SectionHeaderProps = {
  kicker: string;
  title: string;
  body?: string;
  tone?: "light" | "dark";
};

export function SectionHeader({ kicker, title, body, tone = "light" }: SectionHeaderProps) {
  const titleColor = tone === "dark" ? "text-white" : "text-ink";
  const bodyColor = tone === "dark" ? "text-white/75" : "text-slate-600";
  const kickerColor = tone === "dark" ? "!text-sun" : "";

  return (
    <div className="max-w-2xl">
      <p className={`section-kicker ${kickerColor}`}>{kicker}</p>
      <h2 className={`mt-3 text-2xl font-black leading-tight sm:text-4xl ${titleColor}`}>{title}</h2>
      {body ? <p className={`mt-4 text-base leading-7 ${bodyColor}`}>{body}</p> : null}
    </div>
  );
}
