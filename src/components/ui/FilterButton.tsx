import { cn } from "@/lib/utils";

interface FilterButtonProps {
  label: string;
  isSelected: boolean;
  onClick: () => void;
  className?: string;
  variant?: "row" | "pill";
}

/**
 * Shared filter control — quiet by design: selection reads through typography
 * and a small ink marker, never tinted boxes. Rows are borderless text rows;
 * pills are compact neutral chips for numeric choices.
 */
export default function FilterButton({
  label,
  isSelected,
  onClick,
  className,
  variant = "row",
}: FilterButtonProps) {
  if (variant === "pill") {
    return (
      <button
        onClick={onClick}
        className={cn(
          "text-[11px] tracking-[0.08em] transition-colors border rounded-[var(--radius-sm)]",
          isSelected
            ? "border-off-white text-off-white font-medium"
            : "border-border text-muted hover:border-border-strong hover:text-off-white",
          className
        )}
      >
        {label}
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className={cn(
        "group flex w-full items-center gap-3 py-2.5 text-left text-[13px] tracking-[0.02em] transition-colors",
        isSelected ? "text-off-white font-medium" : "text-muted hover:text-off-white",
        className
      )}
    >
      <span
        className={cn(
          "h-1.5 w-1.5 rounded-full transition-colors shrink-0",
          isSelected ? "bg-gold" : "bg-border group-hover:bg-border-strong"
        )}
      />
      {label}
    </button>
  );
}
