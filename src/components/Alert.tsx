import React from "react";
import { cn } from "../utils/helpers";
import { CheckCircleIcon, InfoIcon, WarningIcon, XIcon } from "@phosphor-icons/react";
import Typography from "./Typography";

export interface AlertProps {
  type: "success" | "error" | "warning" | "info";
  title?: string;
  message?: string;
  onClose?: () => void;
  showCloseButton?: boolean;
  variant?: "default" | "filled" | "outline";
  className?: string;
  children?: React.ReactNode;
}

const Alert: React.FC<AlertProps> = ({
  type,
  title,
  message,
  onClose,
  showCloseButton = false,
  variant = "default",
  className,
  children,
}) => {
  const getIcon = () => {
    switch (type) {
      case "success":
        return <CheckCircleIcon size={20} className="text-emerald-500" weight="fill" />;
      case "error":
        return <WarningIcon size={20} className="text-red-500" weight="fill" />;
      case "warning":
        return <WarningIcon size={20} className="text-amber-500" weight="fill" />;
      case "info":
      default:
        return <InfoIcon size={20} className="text-sky-500" weight="fill" />;
    }
  };

  const getTypeClasses = () => {
    switch (type) {
      case "success":
        return {
          default:
            "bg-emerald-500/12 dark:bg-emerald-500/18 backdrop-blur-xl border-emerald-500/30 text-emerald-900 dark:text-emerald-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]",
          filled:
            "bg-emerald-500/90 backdrop-blur-xl border-white/30 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]",
          outline:
            "bg-white/20 dark:bg-white/[0.04] backdrop-blur-md border-emerald-500/55 text-emerald-700 dark:text-emerald-300",
        };
      case "error":
        return {
          default:
            "bg-red-500/12 dark:bg-red-500/18 backdrop-blur-xl border-red-500/30 text-red-900 dark:text-red-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]",
          filled:
            "bg-red-500/90 backdrop-blur-xl border-white/30 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]",
          outline:
            "bg-white/20 dark:bg-white/[0.04] backdrop-blur-md border-red-500/55 text-red-700 dark:text-red-300",
        };
      case "warning":
        return {
          default:
            "bg-amber-500/12 dark:bg-amber-500/18 backdrop-blur-xl border-amber-500/30 text-amber-900 dark:text-amber-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]",
          filled:
            "bg-amber-500/90 backdrop-blur-xl border-white/30 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]",
          outline:
            "bg-white/20 dark:bg-white/[0.04] backdrop-blur-md border-amber-500/55 text-amber-700 dark:text-amber-300",
        };
      case "info":
      default:
        return {
          default:
            "bg-sky-500/12 dark:bg-sky-500/18 backdrop-blur-xl border-sky-500/30 text-sky-900 dark:text-sky-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.45)]",
          filled:
            "bg-sky-500/90 backdrop-blur-xl border-white/30 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]",
          outline:
            "bg-white/20 dark:bg-white/[0.04] backdrop-blur-md border-sky-500/55 text-sky-700 dark:text-sky-300",
        };
    }
  };

  const typeClasses = getTypeClasses()[variant];

  return (
    <div
      className={cn("rounded-[16px] border p-4 transition-all duration-200", typeClasses, className)}
      role="alert"
    >
      <div className="flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">{getIcon()}</div>

        <div className="flex-1 min-w-0">
          {title && (
            <Typography variant="h4" className="text-sm font-semibold mb-1">
              {title}
            </Typography>
          )}
          {message && (
            <Typography variant="p" className="text-sm leading-relaxed">
              {message}
            </Typography>
          )}
          {children}
        </div>

        {showCloseButton && onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Dismiss alert"
            className="flex-shrink-0 ml-2 rounded-full p-1 text-current opacity-70 hover:bg-black/5 dark:hover:bg-white/10 hover:opacity-100 transition-all cursor-pointer"
          >
            <XIcon size={16} />
          </button>
        )}
      </div>
    </div>
  );
};

export default Alert;
