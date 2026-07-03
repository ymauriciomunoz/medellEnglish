import React from 'react';

export default function Header() {
  return (
    <header className="mb-16 text-center pt-10" id="contexto">
      <div className="inline-block px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-semibold rounded-full mb-4 uppercase tracking-widest">
        Estándar Global - Contexto Local
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white mb-6 transition-colors duration-300">Arquitectura Curricular de Inglés</h1>
      <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed transition-colors duration-300">
        Esta guía interactiva traduce los estándares del <strong className="font-bold text-gray-900 dark:text-white">Marco Común Europeo de Referencia (MCER)</strong> al ecosistema educativo de Medellín. Desde los niveles básicos hasta la maestría retórica, explore cómo se construye el bilingüismo en el Distrito.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors duration-300">
          <div className="text-3xl mb-2 font-bold text-blue-600 dark:text-blue-400">12,000+</div>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Estudiantes impactados en el Distrito Bilingüe.</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors duration-300">
          <div className="text-3xl mb-2 font-bold text-blue-600 dark:text-blue-400">B1 / B2</div>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Metas Saber 11 y Saber Pro en Colombia.</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 transition-colors duration-300">
          <div className="text-3xl mb-2 font-bold text-blue-600 dark:text-blue-400">6 Niveles</div>
          <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Escala de dominio desde A1 hasta C2.</p>
        </div>
      </div>
    </header>
  );
}
