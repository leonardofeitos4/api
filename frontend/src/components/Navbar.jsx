export default function Navbar() {
  return (
    <nav className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl font-semibold text-gray-800">Indicadores Econômicos</h1>
        <div className="space-x-6 text-sm font-medium text-gray-600">
          <a href="#" className="hover:text-blue-600">Todos</a>
          <a href="#" className="hover:text-blue-600">Monetária</a>
          <a href="#" className="hover:text-blue-600">Inflação</a>
          <a href="#" className="hover:text-blue-600">Câmbio</a>
          <a href="#" className="hover:text-blue-600">Emprego</a>
          <a href="#" className="hover:text-blue-600">Crédito</a>
        </div>
      </div>
    </nav>
  )
}

