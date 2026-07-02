import React from 'react';
import { Menu, Sun, Moon } from 'lucide-react';

export default function Navbar({ isDarkMode, toggleDarkMode }) {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 shadow-sm transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
              M
            </div>
            <span className="font-bold text-xl tracking-tight dark:text-white">
              Medellinglish <span className="text-blue-600">CEFR</span>
            </span>
          </div>
          <div className="hidden md:flex space-x-8 text-sm font-medium items-center">
            <a href="#contexto" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Contexto</a>
            <a href="#progresion" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Progresión</a>
            <a href="#explorador" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Explorador</a>
            <a href="#arquitectura" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Arquitectura App</a>
            <button onClick={toggleDarkMode} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition">
              {isDarkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-gray-600" />}
            </button>
          </div>
          <div className="md:hidden flex items-center space-x-2">
            <button onClick={toggleDarkMode} className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition">
              {isDarkMode ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-gray-600" />}
            </button>
            <button className="p-2 text-gray-600 dark:text-gray-300">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}
