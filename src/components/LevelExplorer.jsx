import React, { useState } from 'react';
import { cefrData } from '../data/cefrData';

export default function LevelExplorer({ activeLevel, setActiveLevel }) {
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  const data = cefrData[activeLevel];

  return (
    <section className="mb-20" id="explorador">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold mb-2">Explorador Detallado de Niveles</h2>
        <p className="text-gray-600">Seleccione un nivel para desglosar sus competencias, gramática y ejemplos.</p>
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {levels.map((lvl) => (
          <button
            key={lvl}
            onClick={() => setActiveLevel(lvl)}
            className={`px-6 py-3 rounded-xl font-bold transition-all border-2 ${
              activeLevel === lvl
                ? 'bg-blue-600 text-white border-blue-600'
                : 'text-gray-500 border-gray-200 hover:border-blue-600 hover:text-blue-600'
            }`}
          >
            {lvl}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 min-h-[600px] transition-opacity duration-300">
        <div className="p-8">
          <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-4">
            <div>
              <h3 className="text-4xl font-bold text-gray-900">
                {activeLevel}: {data.name}
              </h3>
              <p className="text-blue-600 font-medium mt-1">Equivalencia: {data.exam}</p>
            </div>
            <div className="bg-blue-50 px-4 py-2 rounded-xl text-blue-700 text-sm font-bold border border-blue-100">
              Foco: {activeLevel.startsWith('A') ? 'Supervivencia' : activeLevel.startsWith('B') ? 'Independencia' : 'Maestría'}
            </div>
          </div>

          <p className="text-lg text-gray-600 mb-10 leading-relaxed border-l-4 border-blue-500 pl-6 italic">
            "{data.desc}"
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-2xl">
                <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 bg-blue-500 rounded-full"></span> Gramática Esencial
                </h4>
                <ul className="grid grid-cols-1 gap-2">
                  {data.grammar.map((item, index) => (
                    <li key={index} className="text-sm text-gray-600 flex items-center gap-2">
                      <span>▹</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-gray-50 p-6 rounded-2xl">
                <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full"></span> Temas y Vocabulario
                </h4>
                <div className="flex flex-wrap gap-2">
                  {data.topics.map((t, index) => (
                    <span key={index} className="bg-white px-3 py-1 rounded-full text-xs border border-gray-200 text-gray-500">
                      {t}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-xs font-mono text-blue-600 font-bold">{data.vocab[0]}</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-blue-600 text-white p-6 rounded-2xl shadow-lg">
                <h4 className="font-bold mb-4">Ejemplos Prácticos</h4>
                <div className="space-y-3">
                  {data.examples.map((ex, index) => (
                    <div key={index} className="bg-white/10 p-3 rounded-lg border border-white/20 text-sm font-medium">
                      "{ex}"
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-gray-50 p-6 rounded-2xl">
                <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 bg-amber-500 rounded-full"></span> Funciones Clave
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {data.functions.map((f, index) => (
                    <div key={index} className="text-xs text-gray-600 bg-white p-2 rounded border border-gray-100 text-center">
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
