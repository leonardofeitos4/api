import IndicatorCard from "../components/IndicatorCard"

const indicators = [
  { name: "Ibovespa", value: "127.845,00", unit: "pts", change: "+5.45%", positive: true, source: "B3", color: "bg-orange-500", updatedAt: "15 de janeiro, 15:00" },
  { name: "Dólar (USD/BRL)", value: "5,47", unit: "R$", change: "-7.60%", positive: false, source: "Banco Central", color: "bg-blue-600", updatedAt: "15 de janeiro, 13:45" },
  { name: "Taxa Selic", value: "11,25", unit: "%", change: "+4.65%", positive: true, source: "BCB", color: "bg-purple-600", updatedAt: "15 de janeiro, 11:30" },
  { name: "Balança Comercial", value: "98.567,00", unit: "M USD", change: "+6.74%", positive: true, source: "Ministério da Economia", color: "bg-teal-600", updatedAt: "14 de janeiro, 11:00" },
  { name: "Taxa de Inadimplência", value: "3,10", unit: "%", change: "-6.06%", positive: false, source: "Banco Central", color: "bg-rose-600", updatedAt: "13 de janeiro, 08:30" },
  { name: "Volume de Crédito", value: "5.847,00", unit: "Bi R$", change: "+2.72%", positive: true, source: "BCB", color: "bg-violet-600", updatedAt: "13 de janeiro, 08:00" },
  { name: "Rendimento Médio Real", value: "3.247,00", unit: "R$", change: "+1.82%", positive: true, source: "IBGE", color: "bg-yellow-500", updatedAt: "12 de janeiro, 09:00" },
  { name: "Taxa de Desemprego", value: "7,80", unit: "%", change: "-3.70%", positive: false, source: "IBGE", color: "bg-red-600", updatedAt: "12 de janeiro, 08:00" },
  { name: "IGP-M", value: "3,25", unit: "%", change: "+2.20%", positive: true, source: "FGV", color: "bg-amber-600", updatedAt: "12 de janeiro, 07:00" },
  { name: "Vendas no Varejo", value: "4,80", unit: "%", change: "+14.29%", positive: true, source: "IBGE", color: "bg-pink-500", updatedAt: "11 de janeiro, 07:00" },
  { name: "Produção Industrial", value: "102,40", unit: "índice", change: "+1.59%", positive: true, source: "IBGE", color: "bg-sky-500", updatedAt: "11 de janeiro, 06:00" },
  { name: "IPCA", value: "4,87", unit: "%", change: "+5.41%", positive: true, source: "IBGE", color: "bg-green-600", updatedAt: "10 de janeiro, 06:00" },
]

export default function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
        {indicators.map((item, i) => (
          <IndicatorCard key={i} {...item} />
        ))}
      </div>
    </div>
  )
}
