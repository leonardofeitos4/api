import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function ChartBox({ title, data = [], dual = false }) {
  // `data` aqui usa chaves: { mes, valor, variacao } — compatível com Home.jsx dadosGrafico
  return (
    <div className="w-full">
      <h3 className="text-xl font-semibold mb-4">{title}</h3>
      <div style={{ width: "100%", height: 340 }}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="mes" tick={{ fontSize: 12 }} />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="valor" name="Valor Atual" fill="#3b82f6" radius={[6,6,0,0]} />
            {dual && <Bar dataKey="variacao" name="Variação (%)" fill="#10b981" radius={[6,6,0,0]} />}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
