import "./App.css";

function App() {
  const nombre = "Juan";
  const carrera = "Ingeniería en Sistemas";
  const edad = 20;

  const mensaje = edad >= 18 ? "Eres Mayor de edad" : "Eres Menor de edad";

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        backgroundColor: "#f0f2f5",
        fontFamily: "'Segoe UI', Roboto, sans-serif",
      }}
    >
      <div
        style={{
          backgroundColor: "#e8f0fe",
          borderRadius: "16px",
          padding: "32px 28px",
          width: "320px",
          textAlign: "center",
          boxShadow: "0 4px 16px rgba(0, 0, 0, 0.12)",
        }}
      >
        <h1
          style={{
            fontSize: "22px",
            fontWeight: "700",
            color: "#1a1a2e",
            marginBottom: "16px",
          }}
        >
          Mi perfil
        </h1>

        <img
          src="/images/Foto perfil.jpg"
          alt="Mi foto"
          style={{
            width: "130px",
            height: "130px",
            borderRadius: "50%",
            objectFit: "cover",
            display: "block",
            margin: "0 auto 20px auto",
          }}
        />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            marginBottom: "16px",
          }}
        >
          <p style={{ fontSize: "15px", color: "#555" }}>
            <strong style={{ color: "#1a1a2e" }}>Nombre:</strong> {nombre}
          </p>
          <p style={{ fontSize: "15px", color: "#555" }}>
            <strong style={{ color: "#1a1a2e" }}>Carrera:</strong> {carrera}
          </p>
          <p style={{ fontSize: "15px", color: "#555" }}>
            <strong style={{ color: "#1a1a2e" }}>Edad:</strong> {edad}
          </p>
          <p style={{ fontSize: "15px", color: "#555" }}>{mensaje}</p>
        </div>
      </div>
    </div>
  );
}

export default App;