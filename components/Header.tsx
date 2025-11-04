
import React from 'react';
import { Icon } from './Icon';

interface HeaderProps {
    onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  return (
    <header className="flex-shrink-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between p-4 h-16">
        <div className="flex items-center">
            <button
                onClick={onMenuClick}
                className="lg:hidden text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded"
                aria-label="Open sidebar"
            >
                <Icon name="menu" className="h-6 w-6" />
            </button>
            <div className="relative ml-4 md:ml-0">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                    <Icon name="search" className="h-5 w-5 text-gray-400" />
                </span>
                <input
                    type="text"
                    placeholder="Search files..."
                    className="w-48 sm:w-64 md:w-80 pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
            </div>
        </div>

        <div className="flex items-center space-x-4">
            <button className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500 dark:text-gray-400">
                <Icon name="bell" className="h-6 w-6" />
            </button>
            <img
                src="https://picsum.photos/100/100"
                alt="User Avatar"
                className="h-9 w-9 rounded-full object-cover"
            />
        </div>
      </div>
    </header>
  );
};
