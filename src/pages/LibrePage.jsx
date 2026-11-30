import { Alert } from "reactstrap";

function LibrePage() {
  return (
    <div>
      <h2 className="fw-bold mb-2">Tradiciones Navideñas</h2>
      <p className="text-light-emphasis mb-3">
        Sección libre usando <code>Alert</code> de Reactstrap.
      </p>

      <Alert color="danger" className="text-dark fw-semibold">
        🎄 ¡Atención! Llegó la Navidad y es momento de compartir en familia.
      </Alert>

      <Alert color="success" className="text-dark fw-semibold">
        ✨ Recuerda armar el árbol, encender las luces y disfrutar estas fiestas.
      </Alert>

      <Alert color="warning" className="text-dark fw-semibold mb-0">
        🎁 ¡Felices fiestas y un próspero año nuevo para todos!
      </Alert>
    </div>
  );
}

export default LibrePage;