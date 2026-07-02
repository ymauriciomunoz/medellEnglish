import React from 'react';

export default function Header() {
  return (
    <header className="mb-16 text-center pt-10" id="contexto">
      <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full mb-4 uppercase tracking-widest">
        Estándar Global - Contexto Local
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6">Arquitectura Curricular de Inglés</h1>
      <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
        Esta guía interactiva traduce los estándares del <strong className="font-bold">Marco Común Europeo de Referencia (MCER)</strong> al ecosistema educativo de Medellín. Desde los niveles básicos hasta la maestría retórica, explore cómo se construye el bilingüismo en el Distrito.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="text-3xl mb-2 font-bold text-blue-600">12,000+</div>
          <p className="text-sm text-gray-500 font-medium">Estudiantes impactados en el Distrito Bilingüe.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="text-3xl mb-2 font-bold text-blue-600">B1 / B2</div>
          <p className="text-sm text-gray-500 font-medium">Metas Saber 11 y Saber Pro en Colombia.</p>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="text-3xl mb-2 font-bold text-blue-600">6 Niveles</div>
          <p className="text-sm text-gray-500 font-medium">Escala de dominio desde A1 hasta C2.</p>
        </div>
      </div>
    </header>
  );
}
