"use client";

import React, { useEffect, useState } from "react";

export type TabItem = { label: string; id: string | number };

type TabsProps = {
  items: TabItem[];
  activeIndex?: number;
  onChange?: (index: number) => void;
  className?: string;
  tabClassName?: string;
  panelClassName?: string;
  renderPanel: (item: TabItem) => React.ReactNode;
};

export default function Tabs({
  items,
  activeIndex,
  onChange,
  className = "",
  tabClassName = "",
  panelClassName = "",
  renderPanel,
}: TabsProps) {
  const isControlled = typeof activeIndex === "number";
  const [uncontrolledIndex, setUncontrolledIndex] = useState<number>(activeIndex ?? 0);

  // Derive the effective index from controlled prop or internal state
  const index = isControlled ? (activeIndex as number) : uncontrolledIndex;

  if (!items || items.length === 0) return null;

  function handleClick(i: number) {
    if (onChange) onChange(i);
    if (!isControlled) setUncontrolledIndex(i);
  }

  const active = items[index] ?? items[0];

  return (
    <div>
      <div className={`inline-flex items-center gap-1 rounded-lg bg-gray-100 p-1 dark:bg-white/5 ${className}`}>
        {items.map((t, i) => (
          <button
            key={t.id}
            onClick={() => handleClick(i)}
            className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors duration-150 ${
              i === index
                ? "bg-white text-gray-900 shadow-sm dark:bg-gray-800 dark:text-white"
                : "text-gray-500 hover:text-gray-800 dark:hover:text-gray-200"
            } ${tabClassName}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className={panelClassName}>{renderPanel(active)}</div>
    </div>
  );
}
