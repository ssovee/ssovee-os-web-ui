import React from "react";
import { cn } from "../utils/helpers";
import { ArrowCircleRightIcon } from "@phosphor-icons/react";
import Typography from "./Typography";

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  variant?: "default" | "filled" | "outline";
  size?: "sm" | "md" | "lg";
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  showSubmitButton?: boolean;
  onSubmit?: () => void;
  error?: string;
  label?: string;
  helperText?: string;
  fullWidth?: boolean;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      variant = "default",
      size = "md",
      leftIcon,
      rightIcon,
      showSubmitButton = false,
      onSubmit,
      error,
      label,
      helperText,
      fullWidth = false,
      onKeyUp,
      ...props
    },
    ref
  ) => {
    const baseClasses =
      "transition-all duration-200 focus:outline-none rounded-[12px]";

    const variantClasses = {
      default:
        "liquid-glass-control input-text-default focus:border-brand-color focus:ring-2 focus:ring-brand-color/25 placeholder-light placeholder-default",
      filled:
        "bg-surface-4/85 backdrop-blur-lg input-text-filled border border-white/60 dark:border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] focus:border-brand-color focus:ring-2 focus:ring-brand-color/25 placeholder-light placeholder-filled",
      outline:
        "bg-white/20 dark:bg-white/[0.04] backdrop-blur-md input-text-outline border border-black/12 dark:border-white/18 focus:border-brand-color focus:ring-2 focus:ring-brand-color/25 placeholder-light placeholder-outline",
    };

    const sizeClasses = {
      sm: "h-8 px-2.5 text-sm",
      md: "h-10 px-3.5 text-sm",
      lg: "h-12 px-4 text-base",
    };

    const widthClasses = fullWidth ? "w-full" : "";

    const handleKeyUp = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter" && onSubmit) {
        onSubmit();
      }
      onKeyUp?.(e);
    };

    return (
      <div className={cn("flex flex-col", fullWidth && "w-full")}>
        {label && (
          <label className="text-sm font-medium text-neutral-500 dark:text-white mb-1.5">
            {label}
          </label>
        )}

        <div className="relative">
          {leftIcon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 pointer-events-none">
              {leftIcon}
            </div>
          )}

          <input
            ref={ref}
            className={cn(
              baseClasses,
              variantClasses[variant],
              sizeClasses[size],
              widthClasses,
              leftIcon ? "pl-10" : "",
              rightIcon || showSubmitButton ? "pr-10" : "",
              error && "border-red-500 focus:border-red-500 focus:ring-red-500/30",
              className
            )}
            onKeyUp={handleKeyUp}
            {...props}
          />

          {rightIcon && !showSubmitButton && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400">
              {rightIcon}
            </div>
          )}

          {showSubmitButton && (
            <button
              type="button"
              onClick={onSubmit}
              disabled={props.disabled || props.readOnly || !onSubmit}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 transition-colors hover:text-brand-color disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Submit input"
            >
              <ArrowCircleRightIcon size={20} />
            </button>
          )}
        </div>

        {(error || helperText) && (
          <div className="mt-1">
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

Input.displayName = "Input";

export default Input;
