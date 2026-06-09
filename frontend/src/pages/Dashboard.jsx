export default function Dashboard() {
  return (
    <div>
      <h1>Dashboard Ejecutivo</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: "20px",
          marginTop: "30px"
        }}
      >
        <Card titulo="OT Abiertas" valor="12" />
        <Card titulo="Preventivos Pendientes" valor="7" />
        <Card titulo="Equipos Fuera de Servicio" valor="3" />
        <Card titulo="Técnicos Activos" valor="14" />
      </div>
    </div>
  );
}

function Card({ titulo, valor }) {
  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
      }}
    >
      <h3>{titulo}</h3>
      <h1>{valor}</h1>
    </div>
  );
}
