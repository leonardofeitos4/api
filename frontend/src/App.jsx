import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import IndicatorDetail from "./pages/IndicatorDetail";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/indicador/:id" element={<IndicatorDetail />} />
      </Routes>
    </Router>
  );
}
