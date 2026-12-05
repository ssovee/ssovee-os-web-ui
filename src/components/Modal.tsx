import React, { useEffect } from "react";
import { cn } from "../utils/helpers";
import Typography from "./Typography";
import { XIcon } from "@phosphor-icons/react";
import { GlassLayer, type GlassOptics } from "./liquid-glass/glass-layer";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl" | "full";
  showCloseButton?: boolean;
  closeOnOverlayClick?: boolean;
  closeOnEscape?: boolean;
  className?: string;
}

const MODAL_OPTICS: GlassOptics = {
  bendMode: "radial",
  borderColor: "#000000",
  borderAlpha: 0.08,
  borderWidth: 0.5,
  frostMix: 0.92,
  frostEdge: 1.15,
  saturation: 1.55,
  refraction: 1,
  bendDepth: 0.7,
  bendCurve: 12,
  dispersion: 0,
  magnify: 0,
  light: 0,
  cursorLight: false,
  shadow: 0,
  dark: {
    tintColor: "#14161d",
    tint: 0.68,
    borderColor: "#ffffff",
    borderAlpha: 0.24,
  },
};

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = "md",
  showCloseButton = true,
  closeOnOverlayClick = true,
  closeOnEscape = true,
  className,
}) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && closeOnEscape) {
        onClose();
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose, closeOnEscape]);

  if (!isOpen) return null;

  const sizeClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    full: "max-w-full mx-4",
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget && closeOnOverlayClick) {
      onClose();
    }
  };

  return (
    <div
      data-glass-skip=""
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-md transition-opacity duration-200"
      onClick={handleOverlayClick}
    >
      <div
        data-glass-host=""
        data-glass-skip=""
        className={cn(
          "relative isolate liquid-glass-panel rounded-[24px] w-full mx-4 max-h-[90vh] overflow-visible",
          sizeClasses[size],
          className
        )}
      >
        <GlassLayer
          material="clear"
          tint={0.68}
          blur={14}
          swell={false}
          optics={MODAL_OPTICS}
        />

        <div className="relative z-10 flex flex-col max-h-[90vh] overflow-hidden rounded-[inherit]">
          {/* Header */}
          {(title || showCloseButton) && (
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-black/8 dark:border-white/12">
              {title && (
                <Typography
                  variant="h2"
                  className="text-base font-semibold text-neutral-600 dark:text-white tracking-tight"
                >
                  {title}
                </Typography>
              )}
              {showCloseButton && (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close dialog"
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-black/5 dark:bg-white/10 text-neutral-500 dark:text-neutral-300 hover:bg-black/10 dark:hover:bg-white/20 hover:text-neutral-700 dark:hover:text-white transition-colors cursor-pointer"
                >
                  <XIcon size={16} />
                </button>
              )}
            </div>
          )}

          {/* Content */}
          <div className="px-5 py-4 overflow-y-auto max-h-[calc(90vh-96px)]">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;
