import { useState } from "react";
import { Button } from "reactstrap";

function DeseoNavideno() {
  const [encendido, setEncendido] = useState(false);
  const [indiceDeseo, setIndiceDeseo] = useState(0);

  const deseos = [
    "Que pronto obtenga la play 5 y el GTA VI para navidad.",
    "Ver Avengers doomsday con las personas que mas aprecio .",
    "Muchos éxitos y salud para cada una de las familias de todo el mundo .",
    "Ser feliz con lo que temnga aunque nos haya pasado algo malo .",
  ];

  const alternarLuces = () => {
    setEncendido(!encendido);
  };

  const cambiarDeseo = () => {
    setIndiceDeseo((prev) => (prev + 1) % deseos.length);
  };

  return (
    <div className="p-3 rounded border border-secondary bg-dark text-light">
      <h3 className="h5 fw-bold mb-2">
        Estado de las luces: {encendido ? "✨ ENCENDIDAS" : "🌙 APAGADAS"}
      </h3>

      <p className="text-light-emphasis mb-3">{deseos[indiceDeseo]}</p>

      <div className="d-flex flex-wrap gap-2">
        <Button color={encendido ? "warning" : "success"} onClick={alternarLuces}>
          {encendido ? "Apagar luces" : "Encender luces"}
        </Button>

        <Button color="danger" onClick={cambiarDeseo}>
          Cambiar deseo navideño
        </Button>
      </div>
    </div>
  );
}

function EstadosPage() {
  return (
    <div>
      <h2 className="fw-bold mb-2">Componente Propio con Estados</h2>
      <p className="text-light-emphasis mb-3">
        Ejemplo usando <code>useState</code> y eventos <code>onClick</code> sin
        usar un contador de suma.
      </p>

      <DeseoNavideno />
    </div>
  );
}

export default EstadosPage;