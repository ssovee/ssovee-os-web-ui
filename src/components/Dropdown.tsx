import React, { useState, useRef, useEffect } from "react";
import { cn } from "../utils/helpers";
import { CaretDownIcon } from "@phosphor-icons/react";
import { GlassLayer, type GlassOptics } from "./liquid-glass/glass-layer";

export interface DropdownOption {
  value: string;
  label: string;
  disabled?: boolean;
  icon?: React.ReactNode;
}

export interface DropdownProps {
  options: DropdownOption[];
  value?: string;
  onChange?: (value: string) => void;
  placeholder?: string;
  variant?: "default" | "filled" | "outline";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  className?: string;
  trigger?: React.ReactNode;
}

const MENU_OPTICS: GlassOptics = {
  bendMode: "radial",
  borderColor: "#000000",
  borderAlpha: 0.08,
  borderWidth: 0.35,
  frostMix: 0.9,
  frostEdge: 1.15,
  saturation: 1.5,
  refraction: 1,
  bendDepth: 0.7,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0,
  cursorLight: false,
  shadow: 0,
  dark: {
    tintColor: "#1a1c24",
    tint: 0.72,
    borderColor: "#ffffff",
    borderAlpha: 0.25,
  },
};

const Dropdown: React.FC<DropdownProps> = ({
  options,
  value,
  onChange,
  placeholder = "Select an option",
  variant = "default",
  size = "md",
  disabled = false,
  className,
  trigger,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const selectedOption = options.find((option) => option.value === value);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleToggle = () => {
    if (!disabled) {
      setIsOpen(!isOpen);
    }
  };

  const handleSelect = (option: DropdownOption) => {
    if (!option.disabled) {
      onChange?.(option.value);
      setIsOpen(false);
    }
  };

  const baseClasses =
    "relative isolate transition-all duration-200 focus:outline-none cursor-pointer rounded-[12px]";

  const variantClasses = {
    default:
      "liquid-glass-pill focus-visible:border-brand-color focus-visible:ring-2 focus-visible:ring-brand-color/30",
    filled:
      "bg-surface-4/85 backdrop-blur-lg border border-white/60 dark:border-white/15 focus-visible:border-brand-color focus-visible:ring-2 focus-visible:ring-brand-color/30",
    outline:
      "bg-white/20 dark:bg-white/[0.04] backdrop-blur-md border border-black/12 dark:border-white/18 focus-visible:border-brand-color focus-visible:ring-2 focus-visible:ring-brand-color/30",
  };

  const sizeClasses = {
    sm: "h-8 px-3 text-sm",
    md: "h-10 px-3.5 text-sm",
    lg: "h-12 px-4 text-base",
  };

  return (
    <div ref={dropdownRef} className="relative">
      {trigger ? (
        <div
          onClick={handleToggle}
          className={cn(disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer")}
          aria-disabled={disabled}
        >
          {trigger}
        </div>
      ) : (
        <button
          type="button"
          data-glass-host=""
          onClick={handleToggle}
          disabled={disabled}
          className={cn(
            baseClasses,
            variantClasses[variant],
            sizeClasses[size],
            "w-full flex items-center justify-between gap-2",
            disabled && "opacity-50 cursor-not-allowed",
            className
          )}
        >
          <GlassLayer
            material="clear"
            tint={0.56}
            blur={4}
            pull={false}
            swell={!disabled}
            disabled={disabled}
          />
          <span
            className={cn(
              "truncate",
              selectedOption
                ? "text-neutral-600 dark:text-white"
                : "text-neutral-400 dark:text-neutral-300"
            )}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <CaretDownIcon
            size={16}
            className={cn(
              "shrink-0 text-neutral-400 transition-transform duration-200",
              isOpen && "rotate-180"
            )}
          />
        </button>
      )}

      {isOpen && (
        <div
          data-glass-host=""
          data-glass-skip=""
          className="absolute top-full left-0 right-0 mt-1.5 liquid-glass-panel rounded-[16px] p-1.5 z-50 max-h-60 overflow-y-auto"
        >
          <GlassLayer
            material="clear"
            tint={0.72}
            blur={10}
            swell={false}
            optics={MENU_OPTICS}
          />
          <div className="relative z-10 flex flex-col gap-0.5">
            {options.map((option) => (
              <div
                key={option.value}
                onClick={() => handleSelect(option)}
                className={cn(
                  "px-3 py-2 rounded-[10px] cursor-pointer transition-colors duration-150 flex items-center gap-2 text-sm text-neutral-600 dark:text-neutral-100",
                  option.value === value && "bg-brand-color text-white font-medium shadow-xs",
                  !option.disabled && option.value !== value && "hover:bg-black/5 dark:hover:bg-white/10",
                  option.disabled && "opacity-45 cursor-not-allowed"
                )}
              >
                {option.icon && <span className="shrink-0">{option.icon}</span>}
                <span className="truncate">{option.label}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dropdown;
