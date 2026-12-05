import React from "react";
import { cn } from "../utils/helpers";
import { GlassLayer, type GlassMaterial } from "./liquid-glass/glass-layer";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:
    | "primary"
    | "secondary"
    | "outline"
    | "ghost"
    | "danger"
    | "success"
    | "filled"
    | "text";
  tone?: "primary" | "neutral" | "success" | "danger";
  size?: "sm" | "md" | "lg" | "xl";
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
  rounded?: "sm" | "md" | "lg" | "full";
  /** Enable WebGL2 Liquid Glass surface (default true except for `text` variant). */
  glass?: boolean;
  /** Liquid Glass material (`clear` refracts the backdrop; `tinted` takes the button's CSS fill). */
  material?: GlassMaterial;
  /** Clear glass tint opacity (0-1). */
  tint?: number;
  /** Drag-to-stretch gel pull on pointer hold. Default `false` for desktop controls. */
  pull?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      tone = "primary",
      size = "md",
      loading = false,
      leftIcon,
      rightIcon,
      fullWidth = false,
      rounded = "lg",
      glass = true,
      material,
      tint,
      pull = false,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const baseClasses =
      "relative isolate inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-color/50 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer";

    const variantClasses = {
      primary:
        "bg-brand-color text-white hover:bg-brand-color/90 active:bg-brand-color/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_6px_18px_rgba(0,122,255,0.28)] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_8px_22px_rgba(0,122,255,0.36)] active:shadow-none disabled:bg-brand-color/50 disabled:text-white/80",
      secondary:
        "liquid-glass-pill text-neutral-600 dark:text-white hover:bg-white/75 dark:hover:bg-white/15 active:scale-[0.98]",
      outline:
        "bg-white/30 dark:bg-white/[0.06] backdrop-blur-md text-neutral-500 dark:text-neutral-200 border border-black/10 dark:border-white/18 shadow-[inset_0_1px_0_rgba(255,255,255,0.55)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.14)] hover:bg-white/50 dark:hover:bg-white/12 active:bg-white/40",
      ghost:
        "bg-transparent text-neutral-500 dark:text-neutral-200 hover:bg-white/45 dark:hover:bg-white/10 hover:backdrop-blur-md active:bg-white/30",
      danger:
        "bg-red-500/90 text-white hover:bg-red-500 active:bg-red-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_6px_18px_rgba(239,68,68,0.28)] focus-visible:ring-red-500/50 disabled:bg-red-500/50",
      success:
        "bg-emerald-500/90 text-white hover:bg-emerald-500 active:bg-emerald-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_6px_18px_rgba(16,185,129,0.28)] focus-visible:ring-emerald-500/50 disabled:bg-emerald-500/50",
      filled: "",
      text: "",
    } as Record<Required<ButtonProps>["variant"], string>;

    const filledToneClasses = {
      primary:
        "bg-brand-color text-white hover:bg-brand-color/90 active:bg-brand-color/85 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_6px_18px_rgba(0,122,255,0.28)] disabled:bg-brand-color/50 disabled:text-white/80",
      neutral:
        "liquid-glass-pill text-neutral-700 dark:text-white hover:bg-white/75 dark:hover:bg-white/15 disabled:opacity-50",
      success:
        "bg-emerald-500/90 text-white hover:bg-emerald-500 active:bg-emerald-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_6px_18px_rgba(16,185,129,0.28)] focus-visible:ring-emerald-500/50 disabled:bg-emerald-500/50",
      danger:
        "bg-red-500/90 text-white hover:bg-red-500 active:bg-red-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_6px_18px_rgba(239,68,68,0.28)] focus-visible:ring-red-500/50 disabled:bg-red-500/50",
    } as const;

    const textToneClasses = {
      primary:
        "bg-transparent text-brand-color hover:text-brand-color/90 active:text-brand-color/80 hover:underline underline-offset-2 focus-visible:ring-brand-color/30",
      neutral:
        "bg-transparent text-neutral-400 hover:text-neutral-500 dark:hover:text-neutral-200 focus-visible:ring-surface-1/50",
      success:
        "bg-transparent text-emerald-600 hover:text-emerald-700 focus-visible:ring-emerald-500/30",
      danger:
        "bg-transparent text-red-600 hover:text-red-700 focus-visible:ring-red-500/30",
    } as const;

    const sizeClasses = {
      sm: "h-8 px-3.5 text-sm",
      md: "h-10 px-4.5 text-sm",
      lg: "h-12 px-5.5 text-base",
      xl: "h-14 px-6.5 text-lg",
    };

    const roundedClasses = {
      sm: "rounded-[8px]",
      md: "rounded-[10px]",
      lg: "rounded-full",
      full: "rounded-full",
    };

    const widthClasses = fullWidth ? "w-full" : "";

    const useGlassLayer = glass && variant !== "text" && variant !== "ghost";
    const resolvedMaterial: GlassMaterial =
      material ??
      (variant === "secondary" ||
      variant === "outline" ||
      (variant === "filled" && tone === "neutral")
        ? "clear"
        : "tinted");

    return (
      <button
        ref={ref}
        data-glass-host={useGlassLayer ? "" : undefined}
        className={cn(
          baseClasses,
          variant === "filled"
            ? filledToneClasses[tone]
            : variant === "text"
              ? textToneClasses[tone]
              : variantClasses[variant],
          sizeClasses[size],
          roundedClasses[rounded],
          widthClasses,
          className
        )}
        data-variant={variant}
        data-tone={tone}
        disabled={disabled || loading}
        {...props}
      >
        {useGlassLayer && (
          <GlassLayer
            material={resolvedMaterial}
            tint={tint ?? (resolvedMaterial === "clear" ? 0.55 : undefined)}
            blur={resolvedMaterial === "clear" ? 4 : 0}
            pull={pull}
            swell={!disabled && !loading}
            disabled={disabled}
          />
        )}
        {loading && (
          <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        )}
        {!loading && leftIcon && <span className="mr-2 flex items-center">{leftIcon}</span>}
        {children}
        {!loading && rightIcon && <span className="ml-2 flex items-center">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
