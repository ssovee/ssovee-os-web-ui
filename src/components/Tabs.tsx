import React, { useState, useEffect } from "react";
import { GlassLens } from "./liquid-glass/glass-lens";
import { cn } from "../utils/helpers";

export interface TabItem {
  label: string;
  content: React.ReactNode;
  icon?: React.ReactNode;
}

export interface TabsProps {
  tabs: TabItem[];
  defaultActiveTab?: number;
  onTabChange?: (index: number) => void;
  containerClassName?: string;
  buttonClassName?: string;
  activeButtonClassName?: string;
}

const Tabs: React.FC<TabsProps> = ({
  tabs,
  defaultActiveTab = 0,
  onTabChange,
  containerClassName = "relative isolate inline-flex w-full items-center gap-1 rounded-full bg-black/[0.06] dark:bg-white/[0.08] backdrop-blur-md border border-white/50 dark:border-white/12 p-1 mt-[16px] shadow-[inset_0_1px_2px_rgba(0,0,0,0.06)]",
  buttonClassName = "relative flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-[13px] font-medium cursor-pointer transition-colors duration-200 text-neutral-400 hover:text-neutral-600 dark:text-neutral-300 dark:hover:text-white rounded-full select-none",
  activeButtonClassName = "text-neutral-600 dark:text-white font-semibold",
}) => {
  const [activeTab, setActiveTab] = useState(defaultActiveTab);

  useEffect(() => {
    setActiveTab(defaultActiveTab);
  }, [defaultActiveTab]);

  const handleTabClick = (index: number) => {
    setActiveTab(index);
    if (onTabChange) {
      onTabChange(index);
    }
  };

  return (
    <div className="w-full">
      <div data-glass-host="" role="tablist" className={containerClassName}>
        <GlassLens value={String(activeTab)} />
        {tabs.map((tab, index) => {
          const isActive = activeTab === index;
          return (
            <button
              type="button"
              role="tab"
              aria-selected={isActive}
              key={index}
              className={cn(
                buttonClassName,
                isActive && activeButtonClassName
              )}
              onClick={() => handleTabClick(index)}
            >
              {isActive && (
                <span
                  aria-hidden
                  data-glass-highlight=""
                  className="absolute inset-0 rounded-full bg-white/85 dark:bg-white/18 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_2px_8px_rgba(0,0,0,0.08)] [[data-glass-moving]_&]:opacity-0"
                />
              )}
              {tab.icon && <span className="relative z-20 flex items-center">{tab.icon}</span>}
              <span className="relative z-20">{tab.label}</span>
            </button>
          );
        })}
      </div>
      <div className="w-full mt-4 flex flex-col gap-4">
        {tabs[activeTab]?.content}
      </div>
    </div>
  );
};

export default Tabs;
