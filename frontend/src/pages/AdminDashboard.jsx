import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Plus, Edit, Trash2, Calendar, BarChart3 } from "lucide-react";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("analyses");
  const [analyses, setAnalyses] = useState([]);
  const [indicators, setIndicators] = useState([]);
  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
    fetchData();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/admin/login");
      return;
    }

    try {
      const response = await fetch("http://localhost:8000/users/me", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) throw new Error();

      const userData = await response.json();
      if (!userData.is_admin) {
        navigate("/admin/login");
      }
    } catch {
      localStorage.removeItem("token");
      navigate("/admin/login");
    }
  };

  const fetchData = async () => {
    const token = localStorage.getItem("token");
    try {
      const [analysesRes, indicatorsRes, statsRes] = await Promise.all([
        fetch("http://localhost:8000/analyses/", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch("http://localhost:8000/indicators/", {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch("http://localhost:8000/analyses/stats", {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      setAnalyses(await analysesRes.json());
      setIndicators(await indicatorsRes.json());
      setStats(await statsRes.json());
    } catch (error) {
      console.error("Erro ao buscar dados:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/admin/login");
  };

  const handleDeleteAnalysis = async (id) => {
    if (!confirm("Tem certeza que deseja deletar esta análise?")) return;

    const token = localStorage.getItem("token");
    try {
      await fetch(`http://localhost:8000/analyses/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchData();
    } catch (error) {
      console.error("Erro ao deletar:", error);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-600">Carregando...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-blue-600" />
            <div>
              <h1 className="text-xl font-bold text-gray-800">Painel Administrativo</h1>
              <p className="text-sm text-gray-500">Gerencie indicadores, análises e dados da plataforma</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 text-sm text-gray-600 hover:text-red-600 transition"
          >
            Sair
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Total de Análises</span>
              <div className="w-10 h-10 bg-pink-100 rounded-lg flex items-center justify-center">
                <Edit className="w-5 h-5 text-pink-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.total_analyses || 0}</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Indicadores Ativos</span>
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div className="text-3xl font-bold text-gray-900">{stats.total_indicators || 0}</div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600">Última Atualização</span>
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-5 h-5 text-purple-600" />
              </div>
            </div>
            <div className="text-xl font-bold text-gray-900">
              {stats.latest_update ? formatDate(stats.latest_update) : "—"}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setActiveTab("analyses")}
            className={`px-6 py-2 rounded-lg font-medium transition ${
              activeTab === "analyses"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            Análises
          </button>
          <button
            onClick={() => setActiveTab("indicators")}
            className={`px-6 py-2 rounded-lg font-medium transition ${
              activeTab === "indicators"
                ? "bg-blue-600 text-white"
                : "bg-white text-gray-600 hover:bg-gray-100"
            }`}
          >
            Indicadores
          </button>
        </div>

        {/* Content */}
        {activeTab === "analyses" && (
          <div className="bg-white rounded-2xl shadow-sm">
            <div className="p-6 border-b flex items-center justify-between">
              <h3 className="text-xl font-semibold text-gray-800">Análises Publicadas</h3>
              <button
                onClick={() => navigate("/admin/analises/nova")}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                <Plus className="w-5 h-5" />
                Nova Análise
              </button>
            </div>

            <div className="divide-y">
              {analyses.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  Nenhuma análise cadastrada
                </div>
              ) : (
                analyses.map((analysis) => (
                  <div key={analysis.id} className="p-6 hover:bg-gray-50 transition">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <h4 className="text-lg font-medium text-gray-900 mb-2">
                          {analysis.title}
                        </h4>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <BarChart3 className="w-4 h-4" />
                            {analysis.indicator_name}
                          </span>
                          <span>👤 {analysis.author}</span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {formatDate(analysis.published_at)}
                          </span>
                        </div>
                        {analysis.status === "Destaque" && (
                          <span className="inline-block mt-2 px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded-full">
                            Destaque
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2 ml-4">
                        <button
                          onClick={() => navigate(`/admin/analises/editar/${analysis.id}`)}
                          className="p-2 text-gray-600 hover:text-blue-600 transition"
                        >
                          <Edit className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDeleteAnalysis(analysis.id)}
                          className="p-2 text-gray-600 hover:text-red-600 transition"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === "indicators" && (
          <div className="bg-white rounded-2xl shadow-sm">
            <div className="p-6 border-b flex items-center justify-between">
              <h3 className="text-xl font-semibold text-gray-800">Indicadores</h3>
              <button
                onClick={() => navigate("/admin/indicadores/novo")}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                <Plus className="w-5 h-5" />
                Novo Indicador
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6">
              {indicators.map((indicator) => (
                <div
                  key={indicator.id}
                  className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={`w-10 h-10 ${indicator.color} rounded-lg flex items-center justify-center text-white text-xl`}>
                      📊
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={() => navigate(`/admin/indicadores/editar/${indicator.id}`)}
                        className="p-1 text-gray-400 hover:text-blue-600 transition"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">{indicator.title}</h4>
                  <div className="text-2xl font-bold text-gray-900 mb-1">
                    {indicator.value} {indicator.unit}
                  </div>
                  <div className="text-sm text-gray-500">{indicator.source}</div>
                  <div className="mt-2">
                    <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">
                      {indicator.category}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}