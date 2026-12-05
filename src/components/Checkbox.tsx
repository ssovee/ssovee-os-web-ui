import React from "react";
import { cn } from "../utils/helpers";
import { CheckIcon } from "@phosphor-icons/react";
import Typography from "./Typography";

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "size"> {
  variant?: "default" | "filled";
  size?: "sm" | "md" | "lg";
  error?: string;
  label?: React.ReactNode;
  helperText?: string;
  indeterminate?: boolean;
}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      className,
      variant = "default",
      size = "md",
      error,
      label,
      helperText,
      indeterminate = false,
      checked,
      onChange,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseClasses =
      "transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1 cursor-pointer rounded-[7px]";

    const variantClasses = {
      default:
        "liquid-glass-control focus-visible:border-brand-color focus-visible:ring-brand-color/40 checked:bg-brand-color checked:border-brand-color checked:shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_2px_8px_rgba(0,122,255,0.3)]",
      filled:
        "bg-surface-4/85 backdrop-blur-md border border-white/60 dark:border-white/20 focus-visible:border-brand-color focus-visible:ring-brand-color/40 checked:bg-brand-color checked:border-brand-color checked:shadow-[inset_0_1px_0_rgba(255,255,255,0.4),0_2px_8px_rgba(0,122,255,0.3)]",
    };

    const sizeClasses = {
      sm: "w-4 h-4",
      md: "w-5 h-5",
      lg: "w-6 h-6",
    };

    return (
      <div className="flex flex-col">
        <div className="flex items-start gap-2.5">
          <div className="relative flex items-center">
            <input
              ref={ref}
              type="checkbox"
              className={cn(
                baseClasses,
                variantClasses[variant],
                sizeClasses[size],
                "appearance-none",
                error && "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/50",
                className
              )}
              defaultChecked={checked}
              onChange={onChange}
              disabled={disabled}
              {...props}
            />

            {(checked || indeterminate) && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <CheckIcon
                  size={size === "sm" ? 12 : size === "md" ? 14 : 18}
                  className="text-white"
                  weight="bold"
                />
              </div>
            )}
          </div>

          {label && (
            <label
              className={cn(
                "text-sm text-neutral-500 dark:text-neutral-200 select-none",
                disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"
              )}
            >
              {label}
            </label>
          )}
        </div>

        {(error || helperText) && (
          <div className="mt-1 ml-6">
            {error && (
              <Typography variant="p" className="text-xs text-red-500">
                {error}
              </Typography>
            )}
            {helperText && !error && (
              <Typography variant="p" className="text-xs text-neutral-400">
                {helperText}
              </Typography>
            )}
          </div>
        )}
      </div>
    );
  }
);

Checkbox.displayName = "Checkbox";

export default Checkbox;
