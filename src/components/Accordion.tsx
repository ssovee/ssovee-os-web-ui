import React, { useState } from "react";
import { CaretUpIcon, CaretDownIcon } from "@phosphor-icons/react";

export interface AccordionItem {
  title: string;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  active?: number;
}

const Accordion: React.FC<AccordionProps> = ({ items, active = -1 }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(active);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="w-full space-y-2.5">
      {items.map((item, index) => (
        <div
          key={index}
          className="liquid-glass-surface mx-[10px] rounded-[14px] overflow-hidden transition-all duration-200"
        >
          <button
            type="button"
            onClick={() => toggleAccordion(index)}
            className="w-full text-left px-3.5 py-2.5 bg-white/35 dark:bg-white/[0.04] hover:bg-white/50 dark:hover:bg-white/[0.08] flex justify-between items-center focus:outline-none transition-colors cursor-pointer"
          >
            <span className="font-medium text-neutral-500 dark:text-neutral-100 text-[13px]">
              {item.title}
            </span>
            <span className="flex flex-row gap-[16px] text-neutral-400">
              {activeIndex === index ? (
                <CaretUpIcon size={16} />
              ) : (
                <CaretDownIcon size={16} />
              )}
            </span>
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ${
              activeIndex === index ? "px-3.5 py-3 border-t border-black/5 dark:border-white/10" : "max-h-0"
            }`}
          >
            {item.content}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Accordion;
