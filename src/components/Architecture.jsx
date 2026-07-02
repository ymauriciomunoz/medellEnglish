import React from 'react';

export default function Architecture() {
  return (
    <section className="mb-20" id="arquitectura">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Arquitectura "Medellinglish"</h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Propuesta técnica para la transposición del currículo a una plataforma digital adaptativa.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Module 1 */}
        <div className="bg-white border border-gray-200 p-6 rounded-2xl hover:shadow-lg transition">
          <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center text-indigo-600 mb-4 font-bold">
            1
          </div>
          <h3 className="font-bold mb-2">Motor de Nivelación</h3>
          <p className="text-sm text-gray-500">
            Test diagnóstico basado en Item Response Theory (IRT) que escala según el acierto.
          </p>
        </div>
        {/* Module 2 */}
        <div className="bg-white border border-gray-200 p-6 rounded-2xl hover:shadow-lg transition">
          <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-red-600 mb-4 font-bold">
            2
          </div>
          <h3 className="font-bold mb-2">SRS (Spaced Repetition)</h3>
          <p className="text-sm text-gray-500">
            Algoritmo de curva del olvido para fijar collocations y phrasal verbs.
          </p>
        </div>
        {/* Module 3 */}
        <div className="bg-white border border-gray-200 p-6 rounded-2xl hover:shadow-lg transition">
          <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center text-teal-600 mb-4 font-bold">
            3
          </div>
          <h3 className="font-bold mb-2">IA de Prosodia</h3>
          <p className="text-sm text-gray-500">
            Análisis de inteligibilidad y stress-timing, priorizando la comunicación sobre el acento.
          </p>
        </div>
        {/* Module 4 */}
        <div className="bg-white border border-gray-200 p-6 rounded-2xl hover:shadow-lg transition">
          <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center text-amber-600 mb-4 font-bold">
            4
          </div>
          <h3 className="font-bold mb-2">Misiones Reales</h3>
          <p className="text-sm text-gray-500">
            Escenarios situacionales (ej. Metro de Londres vs. Metro de Medellín).
          </p>
        </div>
      </div>
    </section>
  );
}
