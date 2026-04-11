import * as React from "react";
import { cn } from "@/lib/utils";
import { Zap } from "lucide-react";

export interface ViralityScoreProps extends React.HTMLAttributes<HTMLDivElement> {
  score: number;
  showIcon?: boolean;
}

const ViralityScore = React.forwardRef<HTMLDivElement, ViralityScoreProps>(
  ({ score, showIcon = true, className, ...props }, ref) => {
    const getColor = (s: number) => {
      if (s >= 70) return "text-success border-success/20 bg-success/10";
      if (s >= 40) return "text-warning border-warning/20 bg-warning/10";
      return "text-error border-error/20 bg-error/10";
    };

    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-sm font-bold",
          getColor(score),
          className
        )}
        {...props}
      >
        {showIcon && <Zap className="w-4 h-4 fill-current" />}
        <span>{score < 0 ? 0 : score > 100 ? 100 : score} Score</span>
      </div>
    );
  }
);
ViralityScore.displayName = "ViralityScore";

export { ViralityScore };
