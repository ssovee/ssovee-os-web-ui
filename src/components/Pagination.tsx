import React from "react";
import { cn } from "../utils/helpers";
import { CaretLeftIcon, CaretRightIcon } from "@phosphor-icons/react";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  showFirstLast?: boolean;
  showPrevNext?: boolean;
  maxVisiblePages?: number;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "outline";
  className?: string;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  showFirstLast = true,
  showPrevNext = true,
  maxVisiblePages = 5,
  size = "md",
  variant = "default",
  className,
}) => {
  const getVisiblePages = () => {
    const pages: (number | string)[] = [];
    const halfVisible = Math.floor(maxVisiblePages / 2);

    if (totalPages <= maxVisiblePages) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      let start = Math.max(1, currentPage - halfVisible);
      const end = Math.min(totalPages, start + maxVisiblePages - 1);

      if (end - start + 1 < maxVisiblePages) {
        start = Math.max(1, end - maxVisiblePages + 1);
      }

      if (start > 1) {
        pages.push(1);
        if (start > 2) {
          pages.push("...");
        }
      }

      for (let i = start; i <= end; i++) {
        pages.push(i);
      }

      if (end < totalPages) {
        if (end < totalPages - 1) {
          pages.push("...");
        }
        pages.push(totalPages);
      }
    }

    return pages;
  };

  const handlePageClick = (page: number | string) => {
    if (typeof page === "number") {
      onPageChange(page);
    }
  };

  const sizeClasses = {
    sm: "h-8 min-w-8 px-2.5 text-sm",
    md: "h-9 min-w-9 px-3 text-sm",
    lg: "h-11 min-w-11 px-4 text-base",
  };

  const variantClasses = {
    default: "liquid-glass-pill hover:bg-white/75 dark:hover:bg-white/15",
    outline:
      "bg-white/20 dark:bg-white/[0.04] backdrop-blur-md border border-black/10 dark:border-white/18 hover:bg-white/45 dark:hover:bg-white/12",
  };

  const activeClasses = {
    default:
      "bg-brand-color text-white border-white/35 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_4px_12px_rgba(0,122,255,0.28)]",
    outline:
      "bg-brand-color text-white border-brand-color shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_4px_12px_rgba(0,122,255,0.28)]",
  };

  const renderPageButton = (page: number | string, index: number) => {
    if (page === "...") {
      return (
        <span
          key={`ellipsis-${index}`}
          className={cn("flex items-center justify-center", sizeClasses[size], "text-neutral-400")}
        >
          ...
        </span>
      );
    }

    const isActive = page === currentPage;

    return (
      <button
        type="button"
        key={page}
        onClick={() => handlePageClick(page)}
        className={cn(
          "flex items-center justify-center font-medium transition-all duration-200 rounded-full cursor-pointer",
          sizeClasses[size],
          variantClasses[variant],
          isActive ? activeClasses[variant] : "text-neutral-500 dark:text-neutral-200"
        )}
      >
        {page}
      </button>
    );
  };

  return (
    <div className={cn("flex items-center justify-center gap-1.5", className)}>
      {showFirstLast && currentPage > 1 && (
        <button
          type="button"
          onClick={() => onPageChange(1)}
          className={cn(
            "flex items-center justify-center font-medium transition-all duration-200 rounded-full cursor-pointer",
            sizeClasses[size],
            variantClasses[variant],
            "text-neutral-500 dark:text-neutral-200"
          )}
        >
          First
        </button>
      )}

      {showPrevNext && currentPage > 1 && (
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          aria-label="Previous page"
          className={cn(
            "flex items-center justify-center font-medium transition-all duration-200 rounded-full cursor-pointer",
            sizeClasses[size],
            variantClasses[variant],
            "text-neutral-500 dark:text-neutral-200"
          )}
        >
          <CaretLeftIcon size={16} />
        </button>
      )}

      {getVisiblePages().map((page, index) => renderPageButton(page, index))}

      {showPrevNext && currentPage < totalPages && (
        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          aria-label="Next page"
          className={cn(
            "flex items-center justify-center font-medium transition-all duration-200 rounded-full cursor-pointer",
            sizeClasses[size],
            variantClasses[variant],
            "text-neutral-500 dark:text-neutral-200"
          )}
        >
          <CaretRightIcon size={16} />
        </button>
      )}

      {showFirstLast && currentPage < totalPages && (
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          className={cn(
            "flex items-center justify-center font-medium transition-all duration-200 rounded-full cursor-pointer",
            sizeClasses[size],
            variantClasses[variant],
            "text-neutral-500 dark:text-neutral-200"
          )}
        >
          Last
        </button>
      )}
    </div>
  );
};

export default Pagination;
