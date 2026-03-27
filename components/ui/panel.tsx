import type { ReactNode } from "react";
import { DecorativeRules } from "./decorative-rules";

type PanelProps = {
  children: ReactNode;
  className?: string;
  showCornerTicks?: boolean;
};

export function Panel({
  children,
  className = "",
  showCornerTicks = true,
}: PanelProps) {
  return (
    <div
      className={`relative border border-ink bg-surface ${className}`}
    >
      {showCornerTicks ? <DecorativeRules /> : null}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
