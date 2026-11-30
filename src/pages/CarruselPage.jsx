function CarruselPage() {
  return (
    <div>
      <h2 className="fw-bold mb-2">feria navideña de la paz</h2>
      <p className="text-light-emphasis mb-3">
        Usa las flechas para ver como es la feria .
      </p>

      <div
        id="carouselExample"
        className="carousel slide rounded overflow-hidden border border-secondary shadow-sm"
      >
        <div className="carousel-inner">
          <div className="carousel-item active">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwUckwIsuzF_Jbrs1AqNoHeZs-BxQftqioBvS6d48wa5Ttzm5QGRGJCLgY&s=10"
              className="d-block w-100"
              style={{ height: "340px", objectFit: "cover" }}
              alt="Árbol navideño iluminado"
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://abi.bo/wp-content/uploads/2026/10/images-28.jpg"
              className="d-block w-100"
              style={{ height: "340px", objectFit: "cover" }}
              alt="Esferas y adornos de Navidad"
            />
          </div>
          <div className="carousel-item">
            <img
              src="https://cdn.bolivia.com/sdi/2024/11/09/ya-se-inauguro-la-preferia-navidena-en-la-paz-1262083-0.jpg"
              className="d-block w-100"
              style={{ height: "340px", objectFit: "cover" }}
              alt="Luces festivas navideñas"
            />
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExample"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </div>
  );
}

export default CarruselPage;