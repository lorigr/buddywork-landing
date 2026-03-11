"use client";
import React from "react";

export default function MultiTabSelectorModern({
  tabs,
  displayTabs,
  changeTab,
}: {
  tabs: string[];
  displayTabs?: string[];
  changeTab: (tab: string) => void;
}) {
  const [activeTab, setActiveTab] = React.useState(tabs[0]);

  const handleTabClick = (tab: string) => {
    setActiveTab(tab);
    changeTab(tab);
  };

  return (
    <div className="mx-auto mt-5 flex justify-center">
      <div className="flex overflow-hidden rounded-xl">
        {tabs.map((tab, index) => (
          <div
            key={tab}
            onClick={() => handleTabClick(tab)}
            className={`lg:text-md cursor-pointer bg-base-200/[0.5] px-4 py-2 text-sm transition-colors duration-200 lg:px-6 ${
              activeTab === tab
                ? "bg-primary text-background"
                : "text-base-content hover:bg-gray-500"
            } ${index === 0 ? "rounded-l-full " : ""} ${
              index === tabs.length - 1 ? "rounded-r-full " : ""
            }`}
          >
            {displayTabs ? displayTabs[index] : tab}
          </div>
        ))}
      </div>
    </div>
  );
}
