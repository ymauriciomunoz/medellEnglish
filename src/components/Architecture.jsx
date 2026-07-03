import React from 'react';

export default function Architecture() {
  return (
    <section className="mb-20" id="arquitectura">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4 dark:text-white transition-colors duration-300">Arquitectura "Medellinglish"</h2>
        <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto transition-colors duration-300">
          Propuesta técnica para la transposición del currículo a una plataforma digital adaptativa.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Module 1 */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-2xl hover:shadow-lg transition-all duration-300">
          <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/40 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4 font-bold transition-colors duration-300">
            1
          </div>
          <h3 className="font-bold mb-2 dark:text-gray-100 transition-colors duration-300">Motor de Nivelación</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">
            Test diagnóstico basado en Item Response Theory (IRT) que escala según el acierto.
          </p>
        </div>
        {/* Module 2 */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-2xl hover:shadow-lg transition-all duration-300">
          <div className="w-12 h-12 bg-red-100 dark:bg-red-900/40 rounded-xl flex items-center justify-center text-red-600 dark:text-red-400 mb-4 font-bold transition-colors duration-300">
            2
          </div>
          <h3 className="font-bold mb-2 dark:text-gray-100 transition-colors duration-300">SRS (Spaced Repetition)</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">
            Algoritmo de curva del olvido para fijar collocations y phrasal verbs.
          </p>
        </div>
        {/* Module 3 */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-2xl hover:shadow-lg transition-all duration-300">
          <div className="w-12 h-12 bg-teal-100 dark:bg-teal-900/40 rounded-xl flex items-center justify-center text-teal-600 dark:text-teal-400 mb-4 font-bold transition-colors duration-300">
            3
          </div>
          <h3 className="font-bold mb-2 dark:text-gray-100 transition-colors duration-300">IA de Prosodia</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">
            Análisis de inteligibilidad y stress-timing, priorizando la comunicación sobre el acento.
          </p>
        </div>
        {/* Module 4 */}
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-6 rounded-2xl hover:shadow-lg transition-all duration-300">
          <div className="w-12 h-12 bg-amber-100 dark:bg-amber-900/40 rounded-xl flex items-center justify-center text-amber-600 dark:text-amber-400 mb-4 font-bold transition-colors duration-300">
            4
          </div>
          <h3 className="font-bold mb-2 dark:text-gray-100 transition-colors duration-300">Misiones Reales</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">
            Escenarios situacionales (ej. Metro de Londres vs. Metro de Medellín).
          </p>
        </div>
      </div>
    </section>
  );
}
