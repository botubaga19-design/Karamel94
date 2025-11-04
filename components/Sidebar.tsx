
import React from 'react';
import { SIDEBAR_LINKS } from '../constants';
import { Icon } from './Icon';

interface SidebarProps {
    isSidebarOpen: boolean;
    setSidebarOpen: (isOpen: boolean) => void;
}

const SidebarContent: React.FC = () => (
    <div className="flex flex-col h-full">
        <div className="flex items-center justify-center h-16 flex-shrink-0 px-4">
            <div className="flex items-center text-2xl font-bold text-blue-500">
                <Icon name="cloud" className="h-8 w-8 mr-2" />
                <span>Nubiru</span>
            </div>
        </div>
        <nav className="flex-1 mt-8 px-4 space-y-2">
            {SIDEBAR_LINKS.map((link) => (
                <a
                    key={link.name}
                    href="#"
                    className={`flex items-center px-4 py-2.5 text-base font-medium rounded-lg transition-colors duration-200 ${
                        link.name === 'My Files'
                        ? 'bg-blue-500 text-white shadow-md'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                    }`}
                >
                    <Icon name={link.icon} className="h-6 w-6 mr-3" />
                    {link.name}
                </a>
            ))}
        </nav>
        <div className="px-4 pb-4 mt-auto">
            <div className="p-4 rounded-lg bg-gray-100 dark:bg-gray-800">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Storage</p>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mt-2">
                    <div className="bg-blue-500 h-2.5 rounded-full" style={{ width: '75%' }}></div>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">7.5 GB of 10 GB used</p>
            </div>
        </div>
    </div>
);


export const Sidebar: React.FC<SidebarProps> = ({ isSidebarOpen, setSidebarOpen }) => {
  return (
    <>
        {/* Mobile sidebar overlay */}
        <div
            className={`fixed inset-0 bg-black bg-opacity-30 z-30 lg:hidden transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
            onClick={() => setSidebarOpen(false)}
        ></div>

        {/* Sidebar */}
        <aside
            className={`fixed lg:relative inset-y-0 left-0 z-40 w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
            <SidebarContent />
        </aside>
    </>
  );
};
