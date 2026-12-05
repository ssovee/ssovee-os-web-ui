import React, { useMemo } from "react";
import { cn } from "../utils/helpers";
import { GlassLayer, type GlassMaterial, type GlassOptics } from "./liquid-glass/glass-layer";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "outlined" | "filled";
  padding?: "none" | "sm" | "md" | "lg";
  children: React.ReactNode;
  /** Enable WebGL2 Liquid Glass surface (default true except for `outlined` variant). */
  glass?: boolean;
  /** Liquid Glass material (`clear` or `tinted`). */
  material?: GlassMaterial;
  /** Frosted blur in px when using WebGL2 clear glass. */
  blur?: number;
  /** Repaint backdrop every frame when content moves behind the card. */
  live?: boolean;
  /** Fine-tuned glass optics override. */
  optics?: GlassOptics;
}

const CARD_OPTICS: GlassOptics = {
  bendMode: "radial",
  borderColor: "#ffffff",
  borderAlpha: 0.45,
  borderWidth: 0.9,
  outlineColor: "#000000",
  outlineAlpha: 0.08,
  outlineWidth: 0.25,
  frostMix: 1,
  frostEdge: 1,
  saturation: 1.55,
  refraction: 1,
  bendDepth: 0.65,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0,
  cursorLight: false,
  shadow: 0,
};

const Card = React.forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className,
      variant = "default",
      padding = "md",
      glass = true,
      material,
      blur = 6,
      live = false,
      optics,
      children,
      style,
      ...props
    },
    ref
  ) => {
    const variantClasses = {
      default:
        "liquid-glass-surface text-neutral-600 dark:text-neutral-100",
      elevated:
        "liquid-glass-panel text-neutral-600 dark:text-neutral-100",
      outlined:
        "bg-white/20 dark:bg-white/[0.04] backdrop-blur-md border border-black/10 dark:border-white/18 text-neutral-600 dark:text-neutral-100",
      filled:
        "bg-surface-4/85 backdrop-blur-xl border border-white/60 dark:border-white/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_10px_28px_rgba(0,0,0,0.08)] text-neutral-600 dark:text-neutral-100",
    };

    const paddingClasses = {
      none: "",
      sm: "p-3",
      md: "p-4",
      lg: "p-6",
    };

    const useGlassLayer = glass && variant !== "outlined";
    const resolvedMaterial: GlassMaterial = material ?? "clear";
    const tint = variant === "filled" ? 0.85 : variant === "elevated" ? 0.72 : 0.62;

    const mergedOptics = useMemo<GlassOptics>(
      () => ({
        ...CARD_OPTICS,
        ...optics,
        dark: {
          tintColor: "#20222a",
          tint: variant === "filled" ? 0.72 : 0.56,
          borderColor: optics?.borderColor ?? "#ffffff",
          borderAlpha: optics?.borderAlpha ?? 0.24,
          outlineColor: optics?.outlineColor ?? "#000000",
          outlineAlpha: optics?.outlineAlpha ?? 0.2,
          ...optics?.dark,
        },
      }),
      [optics, variant]
    );

    const hasCustomRounded = className ? /(^|\s)!?rounded-/.test(className) : false;

    return (
      <div
        ref={ref}
        data-glass-host={useGlassLayer ? "" : undefined}
        className={cn(
          "relative isolate transition-all duration-200",
          !hasCustomRounded && "rounded-[18px]",
          variantClasses[variant],
          paddingClasses[padding],
          className
        )}
        style={style}
        {...props}
      >
        {useGlassLayer && (
          <GlassLayer
            material={resolvedMaterial}
            tint={tint}
            blur={blur}
            live={live}
            swell={false}
            optics={mergedOptics}
          />
        )}
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export default Card;
