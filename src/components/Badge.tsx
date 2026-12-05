import React from "react";
import { cn } from "../utils/helpers";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "primary" | "success" | "warning" | "danger" | "info";
  size?: "sm" | "md" | "lg";
  rounded?: "sm" | "md" | "lg" | "full";
  children: React.ReactNode;
}

const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  (
    {
      className,
      variant = "default",
      size = "md",
      rounded = "full",
      children,
      ...props
    },
    ref
  ) => {
    const variantClasses = {
      default:
        "liquid-glass-pill text-neutral-600 dark:text-neutral-100",
      primary:
        "bg-brand-color/85 text-white backdrop-blur-md border border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_4px_12px_rgba(0,122,255,0.24)]",
      success:
        "bg-emerald-500/85 text-white backdrop-blur-md border border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_4px_12px_rgba(16,185,129,0.22)]",
      warning:
        "bg-amber-500/85 text-white backdrop-blur-md border border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_4px_12px_rgba(245,158,11,0.22)]",
      danger:
        "bg-red-500/85 text-white backdrop-blur-md border border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_4px_12px_rgba(239,68,68,0.22)]",
      info:
        "bg-sky-500/85 text-white backdrop-blur-md border border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_4px_12px_rgba(14,165,233,0.22)]",
    };

    const sizeClasses = {
      sm: "px-2.5 py-0.5 text-xs",
      md: "px-3 py-1 text-sm",
      lg: "px-3.5 py-1.5 text-base",
    };

    const roundedClasses = {
      sm: "rounded-[8px]",
      md: "rounded-[10px]",
      lg: "rounded-[14px]",
      full: "rounded-full",
    };

    return (
      <span
        ref={ref}
        className={cn(
          "inline-flex items-center font-medium transition-all duration-200",
          variantClasses[variant],
          sizeClasses[size],
          roundedClasses[rounded],
          className
        )}
        {...props}
      >
        {children}
      </span>
    );
  }
);

Badge.displayName = "Badge";

export default Badge;
