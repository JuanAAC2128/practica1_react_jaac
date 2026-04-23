import './App.css';
import Tarjeta from './Tarjeta';

function App() {

  // Arreglo de objetos
  const personas = [
    {
      nombre: "Ana",
      carrera: "Ingeniería en Software",
      edad: 22,
      imagen: "https://randomuser.me/api/portraits/women/44.jpg"
    },
    {
      nombre: "Carlos",
      carrera: "Ingeniería en Sistemas",
      edad: 28,
      imagen: "https://randomuser.me/api/portraits/men/32.jpg"
    },
    {
      nombre: "Luis",
      carrera: "Informática",
      edad: 17,
      imagen: "https://randomuser.me/api/portraits/men/65.jpg"
    }
  ];

  return (
    <div className="contenedor">

      {
        // Ciclo con map
        personas.map((persona, index) => (
          <Tarjeta
            key={index}
            nombre={persona.nombre}
            carrera={persona.carrera}
            edad={persona.edad}
            imagen={persona.imagen}
          />
        ))
      }

    </div>
  );
}

export default App;