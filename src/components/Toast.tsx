import React, { useEffect, useState } from "react";
import { cn } from "../utils/helpers";
import { CheckCircleIcon, InfoIcon, WarningIcon, XIcon } from "@phosphor-icons/react";
import Typography from "./Typography";
import { GlassLayer, type GlassOptics } from "./liquid-glass/glass-layer";

export interface ToastProps {
  heading?: string;
  message: string;
  type: "error" | "success" | "info" | "warning";
  isVisible: boolean;
  onClose: () => void;
  duration?: number;
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right" | "top-center" | "bottom-center";
  showCloseButton?: boolean;
  className?: string;
}

const TOAST_OPTICS: GlassOptics = {
  bendMode: "radial",
  borderColor: "#ffffff",
  borderAlpha: 0.45,
  borderWidth: 0.6,
  frostMix: 0.9,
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
    tintColor: "#14161e",
    tint: 0.68,
    borderColor: "#ffffff",
    borderAlpha: 0.25,
  },
};

const Toast: React.FC<ToastProps> = ({
  heading,
  message,
  type,
  isVisible,
  onClose,
  duration = 5000,
  position = "bottom-left",
  showCloseButton = true,
  className,
}) => {
  const [isShowing, setIsShowing] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setIsShowing(true);
      let timer: ReturnType<typeof setTimeout> | null = null;
      if (type !== "error" && duration > 0) {
        timer = setTimeout(() => {
          setIsShowing(false);
          setTimeout(onClose, 300);
        }, duration);
      }

      return () => {
        if (timer) {
          clearTimeout(timer);
        }
      };
    }
  }, [isVisible, type, duration, onClose]);

  if (!isVisible) return null;

  const getIcon = () => {
    switch (type) {
      case "error":
        return <WarningIcon size={20} className="text-red-500" weight="fill" />;
      case "success":
        return <CheckCircleIcon size={20} className="text-emerald-500" weight="fill" />;
      case "warning":
        return <WarningIcon size={20} className="text-amber-500" weight="fill" />;
      case "info":
      default:
        return <InfoIcon size={20} className="text-sky-500" weight="fill" />;
    }
  };

  const getTypeClasses = () => {
    switch (type) {
      case "error":
        return "ring-1 ring-red-500/35 bg-red-500/10 dark:bg-red-500/18";
      case "success":
        return "ring-1 ring-emerald-500/35 bg-emerald-500/10 dark:bg-emerald-500/18";
      case "warning":
        return "ring-1 ring-amber-500/35 bg-amber-500/12 dark:bg-amber-500/18";
      case "info":
      default:
        return "ring-1 ring-sky-500/35 bg-sky-500/10 dark:bg-sky-500/18";
    }
  };

  const getPositionClasses = () => {
    switch (position) {
      case "top-left":
        return "top-4 left-4";
      case "top-right":
        return "top-4 right-4";
      case "bottom-left":
        return "bottom-4 left-4";
      case "bottom-right":
        return "bottom-4 right-4";
      case "top-center":
        return "top-4 left-1/2 -translate-x-1/2";
      case "bottom-center":
        return "bottom-4 left-1/2 -translate-x-1/2";
      default:
        return "bottom-4 left-4";
    }
  };

  const handleClose = () => {
    setIsShowing(false);
    setTimeout(onClose, 300);
  };

  return (
    <div
      data-glass-skip=""
      className={cn(
        "fixed z-50 transform transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        getPositionClasses(),
        isShowing ? "translate-y-0 scale-100 opacity-100" : "translate-y-2 scale-95 opacity-0"
      )}
    >
      <div
        data-glass-host=""
        data-glass-skip=""
        className={cn(
          "relative isolate w-80 max-w-sm liquid-glass-panel rounded-[20px] p-4",
          getTypeClasses(),
          className
        )}
      >
        <GlassLayer
          material="clear"
          tint={0.68}
          blur={10}
          swell={false}
          optics={TOAST_OPTICS}
        />
        <div className="relative z-10 flex items-start gap-3">
          <div className="flex-shrink-0 mt-0.5">{getIcon()}</div>

          <div className="flex-1 min-w-0">
            {heading && (
              <Typography
                variant="h4"
                className="text-sm font-semibold mb-0.5 text-neutral-700 dark:text-white"
              >
                {heading}
              </Typography>
            )}
            <Typography
              variant="p"
              className="text-sm leading-relaxed text-neutral-600 dark:text-neutral-200"
            >
              {message}
            </Typography>
          </div>

          {showCloseButton && (
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close notification"
              className="flex-shrink-0 ml-1 rounded-full p-1 text-neutral-400 hover:bg-black/5 dark:hover:bg-white/10 hover:text-neutral-600 dark:hover:text-white transition-colors cursor-pointer"
            >
              <XIcon size={15} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Toast;
