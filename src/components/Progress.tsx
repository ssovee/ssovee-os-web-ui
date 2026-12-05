import React from "react";
import { cn } from "../utils/helpers";

export interface ProgressProps {
  value: number;
  max?: number;
  variant?: "default" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  animated?: boolean;
  className?: string;
}

const Progress: React.FC<ProgressProps> = ({
  value,
  max = 100,
  variant = "default",
  size = "md",
  showLabel = false,
  animated = false,
  className,
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  const variantClasses = {
    default: "bg-brand-color shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]",
    success: "bg-emerald-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]",
    warning: "bg-amber-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]",
    danger: "bg-red-500 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]",
  };

  const sizeClasses = {
    sm: "h-1.5",
    md: "h-2.5",
    lg: "h-3.5",
  };

  const labelSizeClasses = {
    sm: "text-xs",
    md: "text-sm",
    lg: "text-base",
  };

  return (
    <div className={cn("w-full", className)}>
      <div className="flex items-center gap-2.5">
        <div className="flex-1">
          <div
            className={cn(
              "w-full liquid-glass-control rounded-full overflow-hidden",
              sizeClasses[size]
            )}
          >
            <div
              className={cn(
                "h-full rounded-full transition-all duration-300",
                variantClasses[variant],
                animated && "animate-pulse"
              )}
              style={{ width: `${percentage}%` }}
            />
          </div>
        </div>
        {showLabel && (
          <span className={cn("text-neutral-500 dark:text-neutral-200 font-medium", labelSizeClasses[size])}>
            {Math.round(percentage)}%
          </span>
        )}
      </div>
    </div>
  );
};

export default Progress;
