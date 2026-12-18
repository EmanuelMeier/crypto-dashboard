import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";

export default function App() {
  return (
    <Routes>
      {/* Rota principal da aplicação */}
      <Route path="/" element={<Home />} />

      {/* Novas rotas serão adicionadas aqui */}
    </Routes>
  );
}
