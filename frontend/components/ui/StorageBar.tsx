import * as React from "react";
import { cn } from "@/lib/utils";

export interface StorageBarProps extends React.HTMLAttributes<HTMLDivElement> {
  used?: number;
  total?: number;
  value?: number; // 0 to 100 fallback
  barClassName?: string;
}

const StorageBar = React.forwardRef<HTMLDivElement, StorageBarProps>(
  ({ used = 0, total = 100, value, barClassName, className, ...props }, ref) => {
    // Calculate percentage based on used/total or direct value
    const percentage = value !== undefined ? value : (used / total) * 100;

    return (
      <div 
        ref={ref} 
        className={cn("w-full h-2 bg-neutral-800 rounded-full overflow-hidden", className)} 
        {...props}
      >
        <div
          className={cn(
            "h-full bg-gradient-primary transition-all duration-500 ease-out",
            barClassName
          )}
          style={{ width: `${Math.min(100, Math.max(0, percentage))}%` }}
        />
      </div>
    );
  }
);
StorageBar.displayName = "StorageBar";

export { StorageBar };
