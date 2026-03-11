"use client";
import React from "react";

export interface Tab {
  key: string;
  label: string;
}

export default function MultiTabSelector({
  tabs,
  changeTab,
}: {
  tabs: Tab[];
  changeTab: (tab: Tab) => void;
}) {
  const [activeTab, setActiveTab] = React.useState(tabs[0].key);

  const handleTabClick = (tab: Tab) => {
    setActiveTab(tab.key);
    changeTab(tab);
  };
  return (
    <ul className="mx-auto mt-5 flex w-full flex-row justify-center space-x-4 lg:text-xl">
      {tabs.map((tab) => (
        <li
          key={tab.key}
          onClick={() => handleTabClick(tab)}
          className={
            activeTab === tab.key
              ? "cursor-pointer font-bold text-primary underline"
              : "cursor-pointer"
          }
        >
          {tab.label}
        </li>
      ))}
    </ul>
  );
}
