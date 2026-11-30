.padre {
  display: grid;
  grid-template-areas:
    "c1 c1 c1"
    "c2 c2 c2"
    "c3 c3 c4"
    "c5 c5 c5";
  grid-template-columns: 1fr 1fr 240px;
  gap: 10px;
  min-height: 100vh;
  padding: 10px;
}

.c1 {
  grid-area: c1;
}

.c2 {
  grid-area: c2;
}

.c3 {
  grid-area: c3;
  padding: 15px;
}

.c4 {
  grid-area: c4;
  padding: 15px;
}

.c5 {
  grid-area: c5;
  padding: 12px;
  text-align: center;
}

.uno {
  background-color: red;
  color: white;
}

.dos {
  background-color: yellow;
  color: orangered;
}

.tres {
  background-color: green;
  color: white;
}

.c2 ul {
  list-style: none;
  display: flex;
  justify-content: space-around;
  background-color: black;
  padding: 10px;
  margin: 0;
  flex-wrap: wrap;
}

.c2 li {
  background-color: gray;
  margin: 5px;
  padding: 6px 12px;
  border-radius: 4px;
}

.c2 li a {
  color: white;
  text-decoration: none;
  font-weight: 500;
}

.c2 li a:hover {
  text-decoration: underline;
}

.grilla-seis {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
}

.grilla-seis img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 6px;
}

@media (max-width: 768px) {
  .padre {
    grid-template-areas:
      "c1"
      "c2"
      "c3"
      "c4"
      "c5";
    grid-template-columns: 1fr;
  }

  .grilla-seis {
    grid-template-columns: repeat(2, 1fr);
  }
}