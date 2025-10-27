import React from "react";

export default function IndicatorCard({ id, title, value, unit, change, positive, source, color, updatedAt }) {
  // pílula de variação
  const pillClass = positive ? "bg-green-100 text-green-700" : "bg-red-50 text-red-600";

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-lg transition relative">
      <div className="flex items-start justify-between">
        <div className={`w-11 h-11 rounded-lg flex items-center justify-center text-white ${color || "bg-sky-400"}`}>
          {/* emoji placeholder (substitua por ícone se quiser) */}
          <span className="text-xl">📈</span>
        </div>
        <div className="text-gray-400">→</div>
      </div>

      <h3 className="text-lg font-medium text-gray-700 mt-4">{title}</h3>

      <div className="flex items-baseline justify-between mt-3">
        <div>
          <div className="text-3xl font-bold text-gray-900">{value} {unit || ""}</div>
          <div className="text-xs text-gray-400 mt-1">{source}</div>
        </div>

        <div className={`px-3 py-1 rounded-full text-sm font-medium ${pillClass}`}>
          {change}
        </div>
      </div>

      <div className="text-xs text-gray-400 mt-3">Atualizado em {updatedAt || "—"}</div>
    </div>
  );
}
