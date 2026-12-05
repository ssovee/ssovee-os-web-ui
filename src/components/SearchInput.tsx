import React, {
  useImperativeHandle,
  useRef,
  useCallback,
  useEffect,
} from "react";
import { cn } from "../utils/helpers";
import useShortcutFormatter from "../hooks/useShortcutFormatter";
import { globalKeyboardShortcuts } from "../utils/constants";

export interface SearchInputProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "type" | "size"
> {
  onSearch?: (value: string) => void;
  placeholder?: string;
  variant?: "default" | "filled" | "outline";
  size?: "sm" | "md" | "lg";
  showClearButton?: boolean;
  className?: string;
  enableKeyboardShortcuts?: boolean;
  isActive?: boolean;
}

const SearchInput = React.forwardRef<HTMLInputElement, SearchInputProps>(
  (
    {
      onSearch,
      placeholder = "Search...",
      variant = "default",
      size = "md",
      showClearButton = true,
      className,
      value,
      onChange,
      style,
      enableKeyboardShortcuts = false,
      isActive = true,
      ...props
    },
    ref,
  ) => {
    const [searchValue, setSearchValue] = React.useState(value || "");
    const inputRef = useRef<HTMLInputElement>(null);

    useImperativeHandle(ref, () => inputRef.current!);

    const {
      addShortcutListener,
      removeShortcutListener,
      formatKeys,
      getShortcutByCommand,
    } = useShortcutFormatter({ globalKeyboardShortcuts });

    useEffect(() => {
      setSearchValue(value ?? "");
    }, [value]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const newValue = e.target.value;
      setSearchValue(newValue);
      onChange?.(e);
      onSearch?.(newValue);
    };

    const handleClear = useCallback(() => {
      setSearchValue("");
      onSearch?.("");
      const syntheticEvent = {
        target: { value: "" },
      } as React.ChangeEvent<HTMLInputElement>;
      onChange?.(syntheticEvent);
    }, [onChange, onSearch]);

    useEffect(() => {
      if (!enableKeyboardShortcuts || !isActive) return;

      const handleFocusSearch = (e?: KeyboardEvent) => {
        e?.preventDefault();
        inputRef.current?.focus();
      };

      const handleClearShortcut = (e?: KeyboardEvent) => {
        e?.preventDefault();
        handleClear();
        inputRef.current?.blur();
      };

      addShortcutListener("focus_search", handleFocusSearch);
      addShortcutListener("escape_button_action", handleClearShortcut);

      return () => {
        removeShortcutListener("focus_search", handleFocusSearch);
        removeShortcutListener("escape_button_action", handleClearShortcut);
      };
    }, [
      enableKeyboardShortcuts,
      isActive,
      handleClear,
      addShortcutListener,
      removeShortcutListener,
    ]);

    const displayPlaceholder = enableKeyboardShortcuts
      ? `${placeholder} (${formatKeys(getShortcutByCommand("focus_search"))})`
      : placeholder;

    const baseClasses =
      "transition-all duration-200 focus:outline-none rounded-full";

    const variantClasses = {
      default:
        "liquid-glass-control input-text-default focus:border-brand-color focus:ring-2 focus:ring-brand-color/25 placeholder-light placeholder-default",
      filled:
        "bg-surface-4/85 backdrop-blur-lg input-text-filled border border-white/60 dark:border-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.65)] focus:border-brand-color focus:ring-2 focus:ring-brand-color/25 placeholder-light placeholder-filled",
      outline:
        "bg-white/20 dark:bg-white/[0.04] backdrop-blur-md input-text-outline border border-black/12 dark:border-white/18 focus:border-brand-color focus:ring-2 focus:ring-brand-color/25 placeholder-light placeholder-outline",
    };

    const sizeClasses = {
      sm: "h-8 text-sm leading-tight",
      md: "h-10 text-sm leading-tight",
      lg: "h-12 text-base leading-tight",
    };

    const iconSizeClasses = {
      sm: "w-4 h-4",
      md: "w-4.5 h-4.5",
      lg: "w-5 h-5",
    };

    const iconPixelSizes = {
      sm: 16,
      md: 18,
      lg: 20,
    };

    const iconPositionClasses = {
      sm: "left-3",
      md: "left-3.5",
      lg: "left-4",
    };

    const inputPaddings = {
      sm: { left: "2.25rem", right: "0.75rem" },
      md: { left: "2.65rem", right: "0.9rem" },
      lg: { left: "3rem", right: "1.1rem" },
    };

    return (
      <div className="relative w-full min-w-0">
        <div
          className={cn(
            "pointer-events-none absolute top-1/2 z-10 -translate-y-1/2 text-neutral-400",
            iconPositionClasses[size]
          )}
        >
          <svg
            className={cn("block shrink-0", iconSizeClasses[size])}
            width={iconPixelSizes[size]}
            height={iconPixelSizes[size]}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
            focusable="false"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20L16.65 16.65" />
          </svg>
        </div>

        <input
          ref={inputRef}
          type="text"
          placeholder={displayPlaceholder}
          value={searchValue}
          onChange={handleChange}
          className={cn(
            baseClasses,
            variantClasses[variant],
            "w-full min-w-0",
            sizeClasses[size],
            className,
          )}
          style={{
            paddingLeft: inputPaddings[size].left,
            paddingRight: showClearButton && searchValue ? "2.5rem" : inputPaddings[size].right,
            ...style,
          }}
          {...props}
        />

        {showClearButton && searchValue && (
          <button
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-neutral-400 hover:bg-black/5 dark:hover:bg-white/10 hover:text-neutral-600 dark:hover:text-white transition-colors"
            aria-label="Clear search"
            type="button"
          >
            <svg
              className={iconSizeClasses[size]}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        )}
      </div>
    );
  },
);

SearchInput.displayName = "SearchInput";

export default SearchInput;
