function GaleriaPage() {
  return (
    <div className="container text-center">
      <h2>Galería Navideña</h2>

      <div className="row">
        <div className="col">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ43LPLvgApKpqbErVMcMpZABxdDrxSXlqWIuI6y15V1at_m1UHm_Z1p58C&s=10"
            alt="Navidad 1"
            style={{ width: "100%", height: "160px", objectFit: "cover" }}
          />
        </div>
        <div className="col">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRapj6AvA_8PCS7f_1JBB8gX-H3P1B8lYRI-9Xok6tsuC3TPPd7hPfVbU_h&s=10"
            alt="Navidad 2"
            style={{ width: "100%", height: "160px", objectFit: "cover" }}
          />
        </div>
        <div className="col">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTqgg_dD_evcOcojqHzJfzEmyhV1Bi2qd0Zb3ZiZ7ecqg&s=10"
            alt="Navidad 3"
            style={{ width: "100%", height: "160px", objectFit: "cover" }}
          />
        </div>
      </div>

      <div className="row mt-3">
        <div className="col">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQngQXObBGeYcQYtHvzRfpm8meVH63yb4WOGjTckt1u9okUMhYsbn9gbsQ&s=10"
            alt="Navidad 4"
            style={{ width: "100%", height: "160px", objectFit: "cover" }}
          />
        </div>
        <div className="col">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBmZ5JCmPYltdyhznzJoJ9LQ3Y7AJIk4j7-x-dcScs_N8arN0p_03a1qA&s=10"
            alt="Navidad 5"
            style={{ width: "100%", height: "160px", objectFit: "cover" }}
          />
        </div>
        <div className="col">
          <img
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRF1cNK9G5mXCaq_GezNE4UihP0lJaLfXxgac9e6J62HQ&s=10"
            alt="Navidad 6"
            style={{ width: "100%", height: "160px", objectFit: "cover" }}
          />
        </div>
      </div>
    </div>
  );
}

export default GaleriaPage;