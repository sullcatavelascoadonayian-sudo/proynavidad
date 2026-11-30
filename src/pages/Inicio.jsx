import { Link } from "react-router-dom";
import {
  Card,
  CardBody,
  CardTitle,
  CardSubtitle,
  CardText,
  Button,
} from "reactstrap";

function TarjetaNavidad({
  imagen,
  alt,
  titulo,
  subtitulo,
  texto,
  textoBoton,
  ruta,
}) {
  return (
    <Card
      style={{ width: "100%", maxWidth: "20rem" }}
      className="bg-dark text-light border-secondary shadow-sm mx-auto"
    >
      <img
        alt={alt}
        src={imagen}
        style={{ height: "190px", objectFit: "cover" }}
        className="card-img-top"
      />
      <CardBody>
        <CardTitle tag="h5" className="fw-bold">
          {titulo}
        </CardTitle>
        <CardSubtitle className="mb-2 text-warning" tag="h6">
          {subtitulo}
        </CardSubtitle>
        <CardText className="text-light-emphasis">{texto}</CardText>
        <Link to={ruta}>
          <Button color="danger" size="sm">
            {textoBoton}
          </Button>
        </Link>
      </CardBody>
    </Card>
  );
}

function Inicio() {
  return (
    <div>
      <h2 className="fw-bold mb-2">¡Bienvenidos a la Navidad! 🎄</h2>
      <p className="text-light-emphasis">
        Explora las 5 secciones del sitio navideño usando el menú superior o los
        botones de las tarjetas.
      </p>

      <div className="row g-4 mt-2">
        <div className="col-md-6 d-flex justify-content-center">
          <TarjetaNavidad
            imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSyzJn427sI-NRF0repMRAviXiEYXj2DFnWLwAFffgr3SVi-Pt9ADpKYk&s=10"
            alt="Árbol navideño iluminado"
            titulo="Árbol y Luces"
            subtitulo="Espíritu Navideño"
            texto="Decoración clásica, luces cálidas y alegría para compartir en familia durante estas fiestas."
            textoBoton="Ver carrusel"
            ruta="/carrusel"
          />
        </div>

        <div className="col-md-6 d-flex justify-content-center">
          <TarjetaNavidad
            imagen="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGjOkNchYqTpr1_wMCq4qKVUwsQ0oESTYcJoSGpuubWM1hMKYo9bP1DdgX&s=10"
            alt="Regalos de Navidad"
            titulo="Regalos y Buenos Deseos"
            subtitulo="Celebración de Fin de Año"
            texto="Detalles preparados con cariño y nuevos propósitos para cerrar el año con gratitud."
            textoBoton="Ir a galería"
            ruta="/galeria"
          />
        </div>
      </div>
    </div>
  );
}

export default Inicio;