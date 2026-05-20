import React from 'react';

export default function TabNavigation({ tabs, activeTab, onTabChange }) {
  return (
    <div className="flex border-b border-dark-800">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={`px-5 py-3 text-sm font-medium transition-all duration-200 ${
            activeTab === tab ? 'tab-active' : 'tab-inactive'
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
