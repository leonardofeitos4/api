import { useState } from "react";
import { useNavigate } from "react-router-dom";
import IndicatorCard from "../components/IndicatorCard";
import ChartBox from "../components/ChartBox";

export default function Home() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const categorias = ["Todos","Monetária","Inflação","Câmbio","Atividade","Emprego","Crédito","Mercado"];
  const [cat, setCat] = useState("Todos");

  // mock de indicadores
  const indicadores = [
    { id: "ibovespa", title: "Ibovespa", value: "127.845,00", unit: "pts", change: "+5.45%", positive: true, source: "B3", color: "bg-orange-400", updatedAt: "15 de janeiro, 15:00", category: "Mercado" },
    { id: "dolar", title: "Dólar (USD/BRL)", value: "5,47", unit: "R$", change: "-7.60%", positive: false, source: "Banco Central", color: "bg-emerald-500", updatedAt: "15 de janeiro, 13:45", category: "Câmbio" },
    { id: "selic", title: "Taxa Selic", value: "11,25", unit: "%", change: "+4.65%", positive: true, source: "BCB", color: "bg-indigo-500", updatedAt: "15 de janeiro, 11:30", category: "Monetária" },
    { id: "balanca", title: "Balança Comercial", value: "98.567,00", unit: "M USD", change: "+6.74%", positive: true, source: "Ministério da Economia", color: "bg-teal-400", updatedAt: "14 de janeiro, 11:00", category: "Atividade" },
    { id: "inadimplencia", title: "Taxa de Inadimplência", value: "3,10", unit: "%", change: "-6.06%", positive: false, source: "Banco Central", color: "bg-rose-500", updatedAt: "13 de janeiro, 08:30", category: "Crédito" },
    { id: "credito", title: "Volume de Crédito", value: "5.847,00", unit: "Bi R$", change: "+2.72%", positive: true, source: "BCB", color: "bg-violet-500", updatedAt: "13 de janeiro, 08:00", category: "Crédito" },
    { id: "rendimento", title: "Rendimento Médio Real", value: "3.247,00", unit: "R$", change: "+1.82%", positive: true, source: "IBGE", color: "bg-yellow-400", updatedAt: "12 de janeiro, 09:00", category: "Atividade" },
    { id: "desemprego", title: "Taxa de Desemprego", value: "7,80", unit: "%", change: "-3.70%", positive: false, source: "IBGE", color: "bg-red-500", updatedAt: "12 de janeiro, 08:00", category: "Emprego" },
    { id: "igpm", title: "IGP-M", value: "3,25", unit: "%", change: "+2.20%", positive: true, source: "FGV", color: "bg-amber-500", updatedAt: "12 de janeiro, 07:00", category: "Inflação" },
    { id: "varejo", title: "Vendas no Varejo", value: "4,80", unit: "%", change: "+14.29%", positive: true, source: "IBGE", color: "bg-pink-400", updatedAt: "11 de janeiro, 07:00", category: "Atividade" },
    { id: "producao", title: "Produção Industrial", value: "102,40", unit: "índice", change: "+1.59%", positive: true, source: "IBGE", color: "bg-sky-500", updatedAt: "11 de janeiro, 06:00", category: "Atividade" },
    { id: "ipca", title: "IPCA", value: "4,87", unit: "%", change: "+5.41%", positive: true, source: "IBGE", color: "bg-green-500", updatedAt: "10 de janeiro, 06:00", category: "Inflação" },
  ];

  // filtro categoria + busca
  const shown = indicadores.filter(i =>
    (cat === "Todos" || i.category === cat) &&
    (i.title.toLowerCase().includes(search.toLowerCase()) || i.id.toLowerCase().includes(search.toLowerCase()))
  );

  // dados para gráfico comparativo
  const dadosGrafico = indicadores.slice(0,6).map(i => ({
    mes: i.title,
    valor: Number(String(i.value).replace(/\./g,"").replace(",", ".")) || 0,
    variacao: parseFloat(String(i.change).replace("%","").replace(",", ".")) || 0,
  }));

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      {/* top title + actions */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Indicadores Econômicos</h1>
          <p className="text-gray-500 mt-2">📊 Dados atualizados em tempo real de fontes oficiais</p>
        </div>

        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-white border rounded-lg shadow-sm hover:bg-gray-50">📥 Exportar CSV</button>
          <button className="px-4 py-2 bg-white border rounded-lg shadow-sm hover:bg-gray-50">🔄 Atualizar</button>
        </div>
      </div>

      {/* painel resumo */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-blue-600 text-white rounded-2xl p-6 shadow-md">
          <div className="text-sm">Total de Indicadores</div>
          <div className="text-3xl font-bold mt-2">{indicadores.length}</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow-md">
          <div className="text-sm text-purple-600">Fontes Oficiais</div>
          <div className="text-2xl font-bold mt-2">{new Set(indicadores.map(i => i.source)).size}</div>
        </div>
        <div className="bg-green-50 rounded-2xl p-6 shadow-md">
          <div className="text-sm text-gray-700">Última Atualização</div>
          <div className="text-2xl font-bold mt-2">15:00:00</div>
        </div>
      </div>

      {/* gráfico comparativo */}
      <div className="bg-white rounded-2xl p-6 shadow-md min-h-[300px]">
        <ChartBox title="Comparação de Indicadores" data={dadosGrafico} dual />
      </div>

      {/* filtros de categoria */}
      <div className="flex gap-3 flex-wrap">
        {categorias.map(c => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`text-sm px-3 py-1 rounded-full border ${cat===c ? "bg-blue-600 text-white" : "bg-white text-gray-600"}`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* busca */}
      <div>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar indicador..."
          className="w-full max-w-md border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-300"
        />
      </div>

      {/* cards de indicadores */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
        {shown.map(i => (
          <div key={i.id} className="cursor-pointer" onClick={() => navigate(`/indicador/${i.id}`)}>
            <IndicatorCard {...i} />
          </div>
        ))}
      </div>
    </div>
  );
}
