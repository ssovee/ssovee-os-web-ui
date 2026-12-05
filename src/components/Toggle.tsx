import React from "react";
import { cn } from "../utils/helpers";
import Typography from "./Typography";

export interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  variant?: "default" | "success" | "warning" | "danger";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  label?: string;
  helperText?: string;
  fullWidth?: boolean;
}

const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  (
    {
      checked,
      onChange,
      variant = "default",
      size = "md",
      disabled = false,
      label,
      helperText,
      fullWidth = false,
    },
    ref
  ) => {
    const baseClasses =
      "relative flex items-center rounded-full cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 border";

    const variantClasses = {
      default: "focus-visible:ring-brand-color/50",
      success: "focus-visible:ring-emerald-500/50",
      warning: "focus-visible:ring-amber-500/50",
      danger: "focus-visible:ring-red-500/50",
    };

    const uncheckedTrack =
      "bg-black/15 dark:bg-white/15 border-white/40 dark:border-white/15 shadow-[inset_0_1px_3px_rgba(0,0,0,0.18)]";

    const toggleClasses = {
      default: checked
        ? "bg-brand-color border-white/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_2px_10px_rgba(0,122,255,0.35)]"
        : uncheckedTrack,
      success: checked
        ? "bg-emerald-500 border-white/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_2px_10px_rgba(16,185,129,0.35)]"
        : uncheckedTrack,
      warning: checked
        ? "bg-amber-500 border-white/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_2px_10px_rgba(245,158,11,0.35)]"
        : uncheckedTrack,
      danger: checked
        ? "bg-red-500 border-white/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.35),0_2px_10px_rgba(239,68,68,0.35)]"
        : uncheckedTrack,
    };

    const sizeClasses = {
      sm: "w-9 h-5 px-0.5",
      md: "w-11 h-6 px-0.5",
      lg: "w-14 h-7 px-1",
    };

    const thumbSizeClasses = {
      sm: "w-3.5 h-3.5",
      md: "w-4.5 h-4.5",
      lg: "w-5 h-5",
    };

    const thumbTransformClasses = {
      sm: checked ? "translate-x-4" : "translate-x-0",
      md: checked ? "translate-x-5" : "translate-x-0",
      lg: checked ? "translate-x-7" : "translate-x-0",
    };

    const widthClasses = fullWidth ? "w-full" : "";

    const handleClick = () => {
      if (!disabled) {
        onChange(!checked);
      }
    };

    return (
      <div className={cn("flex flex-col", fullWidth && "w-full")}>
        <div className={cn("flex items-center gap-2.5", fullWidth && "w-full")}>
          <button
            ref={ref}
            type="button"
            className={cn(
              baseClasses,
              variantClasses[variant],
              toggleClasses[variant],
              sizeClasses[size],
              widthClasses,
              disabled && "opacity-50 cursor-not-allowed"
            )}
            onClick={handleClick}
            disabled={disabled}
            role="switch"
            aria-checked={checked}
          >
            <div
              className={cn(
                "rounded-full bg-white/95 backdrop-blur-sm shadow-[0_2px_6px_rgba(0,0,0,0.22),inset_0_1px_0_rgba(255,255,255,1)] transform transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
                thumbSizeClasses[size],
                thumbTransformClasses[size]
              )}
            />
          </button>

          {label && (
            <span
              className={cn(
                "text-sm text-neutral-500 dark:text-neutral-200 select-none",
                disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"
              )}
              onClick={disabled ? undefined : handleClick}
              aria-disabled={disabled}
            >
              {label}
            </span>
          )}
        </div>

        {helperText && (
          <div className="mt-1 ml-12">
            <Typography variant="p" className="text-xs text-neutral-400">
              {helperText}
            </Typography>
          </div>
        )}
      </div>
    );
  }
);

Toggle.displayName = "Toggle";

export default Toggle;
