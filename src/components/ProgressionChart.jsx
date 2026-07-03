import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function ProgressionChart() {
  const options = {
    maintainAspectRatio: false,
    responsive: true,
    scales: {
      y: { beginAtZero: true, grid: { display: false } },
      x: { grid: { display: false } },
    },
    plugins: { legend: { display: false } },
  };

  const data = {
    labels: ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'],
    datasets: [
      {
        label: 'Horas Acumuladas (Est. Cambridge)',
        data: [100, 200, 400, 600, 800, 1200],
        backgroundColor: '#3b82f6',
        borderRadius: 8,
      },
    ],
  };

  return (
    <section className="mb-20 bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-sm border border-gray-100 dark:border-gray-700 transition-colors duration-300" id="progresion">
      <div className="flex flex-col md:flex-row gap-12 items-center">
        <div className="w-full md:w-1/2">
          <h2 className="text-3xl font-bold mb-4 dark:text-white transition-colors duration-300">Progresión de Inversión Cognitiva</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6 transition-colors duration-300">
            El aprendizaje de una lengua no es lineal. Cada nivel superior requiere un aumento exponencial en las horas de estudio guiado y práctica autónoma. Este gráfico muestra el tiempo acumulado necesario para alcanzar cada hito según Cambridge English.
          </p>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/40 rounded-full flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold transition-colors duration-300">1</div>
              <div>
                <h4 className="font-bold dark:text-gray-100 transition-colors duration-300">Contenido Esencial</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 transition-colors duration-300">Lo innegociable de cada banda para evitar la fosilización.</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/40 rounded-full flex items-center justify-center text-green-600 dark:text-green-400 font-bold transition-colors duration-300">2</div>
              <div>
                <h4 className="font-bold dark:text-gray-100 transition-colors duration-300">Carga Cognitiva</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 transition-colors duration-300">Optimización de estructuras según la capacidad de procesamiento.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2">
          <div className="chart-container">
            <Bar options={options} data={data} />
          </div>
        </div>
      </div>
    </section>
  );
}
