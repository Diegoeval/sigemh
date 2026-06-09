import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Ordenes from "./pages/Ordenes";
import Reportes from "./pages/Reportes";
import Configuracion from "./pages/Configuracion";

function App() {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <aside
        style={{
          width: "250px",
          background: "#0F2540",
          color: "white",
          padding: "20px"
        }}
      >
        <h2>SIGEMH</h2>

        <nav
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            marginTop: "30px"
          }}
        >
          <a href="/">Dashboard</a>
          <a href="/ordenes">Órdenes</a>
          <a href="/reportes">Reportes</a>
          <a href="/configuracion">Configuración</a>
        </nav>
      </aside>

      <main
        style={{
          flex: 1,
          padding: "30px"
        }}
      >
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/ordenes" element={<Ordenes />} />
          <Route path="/reportes" element={<Reportes />} />
          <Route path="/configuracion" element={<Configuracion />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
