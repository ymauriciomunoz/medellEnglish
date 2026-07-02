import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Header from './components/Header';
import ProgressionChart from './components/ProgressionChart';
import LevelExplorer from './components/LevelExplorer';
import SkillRadar from './components/SkillRadar';
import Architecture from './components/Architecture';

function App() {
  const [activeLevel, setActiveLevel] = useState('A1');
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  return (
    <div className="antialiased font-sans bg-[#fdfbf7] dark:bg-gray-900 text-gray-700 dark:text-gray-200 min-h-screen transition-colors duration-300">
      <Navbar isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Header />
        <ProgressionChart />
        <LevelExplorer activeLevel={activeLevel} setActiveLevel={setActiveLevel} />
        <SkillRadar activeLevel={activeLevel} />
        <Architecture />
      </main>

      <footer className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-500 text-sm">© 2024 Guía Curricular Basada en MCER / CEFR Companion Volume 2020.</p>
          <p className="text-gray-400 text-xs mt-2">Desarrollado para el Programa Distrito Bilingüe - Medellín.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
