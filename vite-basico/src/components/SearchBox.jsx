import { useState } from "react";

function SearchBox() {
  
  const [city, setCity] = useState("")

  return (
    <>
    <section className="search-box">
      <label>
        Ciudad
        <input type="text" placeholder="Santiago, Chile" />
      </label>
      <label>
        Tipo
        <input type="text" placeholder="Apartamento" />
      </label>
      <label>
        Huéspedes
        <input type="number" placeholder="2" />
      </label>
      <button>Buscar</button>
    </section>
    </>
  );
}

export default SearchBox;