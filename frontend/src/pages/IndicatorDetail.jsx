import { useParams, useNavigate } from "react-router-dom";
import ChartBox from "../components/ChartBox";

export default function IndicatorDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  // mocks por id (pode buscar na API depois)
  const db = {
    ibovespa: {
      title: "Ibovespa",
      source: "B3",
      value: "127.845,00 pts",
      variation: 5.45,
      updatedAt: "15 de janeiro, 15:00",
      description: "O Ibovespa é o principal indicador da bolsa brasileira. ...",
      historico: [
        { mes: "jun de 24", valor: 118000 },
        { mes: "jul de 24", valor: 120000 },
        { mes: "ago de 24", valor: 124500 },
        { mes: "set de 24", valor: 127845 },
      ],
    },
    dolar: {
      title: "Dólar (USD/BRL)",
      source: "Banco Central",
      value: "5,47 R$",
      variation: -7.6,
      updatedAt: "15 de janeiro, 13:45",
      description: "Taxa de câmbio entre USD e BRL. ...",
      historico: [
        { mes: "jun de 24", valor: 5.6 },
        { mes: "jul de 24", valor: 5.5 },
        { mes: "ago de 24", valor: 5.55 },
        { mes: "set de 24", valor: 5.47 },
      ],
    },
    // adicione outros conforme necessário...
  };

  const indicador = db[id];

  if (!indicador) {
    return (
      <div className="p-8">
        <button onClick={() => navigate(-1)} className="px-3 py-1 bg-gray-200 rounded">← Voltar</button>
        <p className="mt-6 text-gray-600">Indicador não encontrado.</p>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">{indicador.title}</h2>
          <p className="text-sm text-gray-500">{indicador.source}</p>
        </div>
        <button onClick={() => navigate(-1)} className="px-3 py-2 bg-white rounded shadow">← Voltar</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow">
          <div className="text-sm text-gray-500">Valor Atual</div>
          <div className="text-2xl font-bold mt-2">{indicador.value}</div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow">
          <div className="text-sm text-gray-500">Variação</div>
          <div className={`text-2xl font-bold mt-2 ${indicador.variation >= 0 ? "text-green-600" : "text-red-600"}`}>
            {indicador.variation >= 0 ? "+" : ""}{indicador.variation}%
          </div>
        </div>
        <div className="bg-white rounded-2xl p-6 shadow">
          <div className="text-sm text-gray-500">Última Atualização</div>
          <div className="text-2xl font-bold mt-2">{indicador.updatedAt}</div>
        </div>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow">
        <ChartBox title={`Histórico - ${indicador.title}`} data={indicador.historico} />
      </div>

      <div className="bg-white rounded-2xl p-6 shadow">
        <h3 className="text-xl font-semibold mb-2">Análise Econômica</h3>
        <p className="text-gray-700">{indicador.description}</p>
      </div>
    </div>
  );
}
