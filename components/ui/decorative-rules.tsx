type DecorativeRulesProps = {
  className?: string;
};

export function DecorativeRules({ className = "" }: DecorativeRulesProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 z-0 ${className}`}
      aria-hidden
    >
      <span className="absolute left-3 top-3 h-4 w-px bg-ink" />
      <span className="absolute left-3 top-3 h-px w-4 bg-ink" />
      <span className="absolute right-3 top-3 h-4 w-px bg-ink" />
      <span className="absolute right-3 top-3 h-px w-4 bg-ink" />
      <span className="absolute bottom-3 left-3 h-4 w-px bg-ink" />
      <span className="absolute bottom-3 left-3 h-px w-4 bg-ink" />
      <span className="absolute bottom-3 right-3 h-4 w-px bg-ink" />
      <span className="absolute bottom-3 right-3 h-px w-4 bg-ink" />
    </div>
  );
}
