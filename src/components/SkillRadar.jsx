import React from 'react';
import { Radar } from 'react-chartjs-2';
import { cefrData } from '../data/cefrData';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

export default function SkillRadar({ activeLevel }) {
  const data = cefrData[activeLevel];

  const chartOptions = {
    maintainAspectRatio: false,
    responsive: true,
    scales: {
      r: { min: 0, max: 100, ticks: { display: false } },
    },
    plugins: { legend: { display: false } },
  };

  const chartData = {
    labels: ['Listening', 'Speaking', 'Reading', 'Writing'],
    datasets: [
      {
        label: `Nivel ${activeLevel}`,
        data: [data.skills.listening, data.skills.speaking, data.skills.reading, data.skills.writing],
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        borderColor: '#3b82f6',
        pointBackgroundColor: '#3b82f6',
      },
    ],
  };

  return (
    <section className="mb-20">
      <div className="bg-gray-900 text-white rounded-3xl p-10 overflow-hidden relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <h2 className="text-3xl font-bold mb-6">Balance de Habilidades</h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              A medida que avanzas en el MCER, el equilibrio entre las cuatro habilidades cambia. En niveles iniciales, el <strong className="text-white">Listening</strong> y el <strong className="text-white">Vocabulary</strong> concreto son prioritarios para romper el analfabetismo auditivo. En niveles C, el <strong className="text-white">Writing</strong> y el <strong className="text-white">Speaking</strong> estratégico toman el mando.
            </p>
          </div>
          <div className="bg-white/5 p-6 rounded-2xl backdrop-blur-sm">
            <div className="chart-container">
              <Radar options={chartOptions} data={chartData} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
