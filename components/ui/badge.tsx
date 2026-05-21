import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest",
  {
    variants: {
      variant: {
        neutral: "border-border bg-surface-high text-on-surface-variant",
        violet: "border-accent-violet/30 bg-accent-violet/15 text-accent-violet",
        cyan: "border-accent-cyan/30 bg-accent-cyan/15 text-accent-cyan",
        emerald: "border-accent-emerald/30 bg-accent-emerald/15 text-accent-emerald",
        amber: "border-accent-amber/30 bg-accent-amber/15 text-accent-amber",
        crimson: "border-accent-crimson/30 bg-accent-crimson/15 text-accent-crimson",
      },
    },
    defaultVariants: { variant: "neutral" },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
