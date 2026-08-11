import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium tracking-wide",
  {
    variants: {
      variant: {
        default: "bg-surface-2 text-foreground",
        accent: "bg-accent/12 text-accent",
        success: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400",
        warning: "bg-apricot/25 text-amber-700 dark:text-apricot",
        danger: "bg-red-500/12 text-red-600 dark:text-red-400",
        outline: "border border-border-subtle text-muted",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
