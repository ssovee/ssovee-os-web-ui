import React from "react";
import { cn } from "../utils/helpers";
import Typography from "./Typography";

export interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  variant?: "default" | "filled" | "outline";
  size?: "sm" | "md" | "lg";
  error?: string;
  label?: string;
  helperText?: string;
  fullWidth?: boolean;
  resize?: "none" | "vertical" | "horizontal" | "both";
}

const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
  (
    {
      className,
      variant = "default",
      size = "md",
      error,
      label,
      helperText,
      fullWidth = false,
      resize = "vertical",
      ...props
    },
    ref
  ) => {
    const baseClasses =
      "transition-all duration-200 focus:outline-none rounded-[14px]";

    const variantClasses = {
      default:
        "liquid-glass-control input-text-default focus:border-brand-color focus:ring-2 focus:ring-brand-color/25 placeholder-light placeholder-default",
      filled:
        "bg-surface-4/85 backdrop-blur-lg input-text-filled border border-white/60 dark:border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] focus:border-brand-color focus:ring-2 focus:ring-brand-color/25 placeholder-light placeholder-filled",
      outline:
        "bg-white/20 dark:bg-white/[0.04] backdrop-blur-md input-text-outline border border-black/12 dark:border-white/18 focus:border-brand-color focus:ring-2 focus:ring-brand-color/25 placeholder-light placeholder-outline",
    };

    const sizeClasses = {
      sm: "px-2.5 py-1.5 text-sm",
      md: "px-3.5 py-2.5 text-sm",
      lg: "px-4 py-3 text-base",
    };

    const resizeClasses = {
      none: "resize-none",
      vertical: "resize-y",
      horizontal: "resize-x",
      both: "resize",
    };

    const widthClasses = fullWidth ? "w-full" : "";

    return (
      <div className={cn("flex flex-col", fullWidth && "w-full")}>
        {label && (
          <label className="text-sm font-medium text-neutral-500 dark:text-white mb-1.5">
            {label}
          </label>
        )}

        <textarea
          ref={ref}
          className={cn(
            baseClasses,
            variantClasses[variant],
            sizeClasses[size],
            resizeClasses[resize],
            widthClasses,
            error && "border-red-500 focus:border-red-500 focus:ring-red-500/30",
            className
          )}
          {...props}
        />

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

TextArea.displayName = "TextArea";

export default TextArea;
