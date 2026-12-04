// ============================================================
// Badge — small ink-bordered chip. No hard shadow: these appear
// in dense clusters where 4px offsets would turn into noise.
// ============================================================
interface BadgeProps {
  label: string;
  size?: "sm" | "md";
}

export default function Badge({ label, size = "md" }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center whitespace-nowrap rounded-md border-2 border-ink bg-page font-mono text-secondary dark:text-white ${
        size === "sm" ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-1 text-xs"
      }`}
    >
      {label}
    </span>
  );
}
