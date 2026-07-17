interface ChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

export function Chip({ label, active, onClick }: ChipProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`shrink-0 rounded-sm border px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
        active
          ? "border-amber bg-amber font-medium text-board"
          : "border-edge bg-panel text-chalk-dim hover:border-chalk-dim hover:text-chalk"
      }`}
    >
      {label}
    </button>
  );
}
