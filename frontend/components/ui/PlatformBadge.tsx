import * as React from "react";
import { cn } from "@/lib/utils";
import { Music2, Instagram, Youtube } from "lucide-react";

export type Platform = "tiktok" | "instagram" | "youtube";

export interface PlatformBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  platform: Platform;
}

const platformConfig = {
  tiktok: {
    icon: Music2,
    label: "TikTok",
    className: "bg-white/10 text-white",
  },
  instagram: {
    icon: Instagram,
    label: "Instagram",
    className: "bg-pink-500/10 text-pink-500",
  },
  youtube: {
    icon: Youtube,
    label: "YouTube",
    className: "bg-red-500/10 text-red-500",
  },
};

const PlatformBadge = React.forwardRef<HTMLDivElement, PlatformBadgeProps>(
  ({ platform, className, ...props }, ref) => {
    const config = platformConfig[platform];
    const Icon = config.icon;

    return (
      <div
        ref={ref}
        className={cn(
          "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider border border-transparent",
          config.className,
          className
        )}
        {...props}
      >
        <Icon className="w-3 h-3" />
        <span>{config.label}</span>
      </div>
    );
  }
);
PlatformBadge.displayName = "PlatformBadge";

export { PlatformBadge };
