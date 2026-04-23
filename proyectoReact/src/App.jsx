import "./App.css";

function App() {
  const nombre = "Juan";
  const carrera = "Ingeniería en Sistemas";
  const edad = 20;

  const mensaje = edad >= 18 ? "Eres Mayor de edad" : "Eres Menor de edad";

  return (
    <div className="pagina">
      <div className="tarjeta">
        <h1>Mi perfil</h1>

        <img
          src="/images/Foto perfil.jpg"
          alt="Mi foto"
          className="foto-perfil"
        />

        <div className="info">
          <p><strong>Nombre:</strong> {nombre}</p>
          <p><strong>Carrera:</strong> {carrera}</p>
          <p><strong>Edad:</strong> {edad}</p>
          <p>{mensaje}</p>
        </div>
      </div>
    </div>
  );
}

export default App;