import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPokemons() {
      try {
        // Traemos 50 pokémon
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=50");
        const data = await res.json();

        // Mapear cada resultado con su ID y construir la imagen
        const list = data.results.map((p) => {
          const id = p.url.split("/").filter(Boolean).pop(); // último número de la URL
          return {
            id,
            name: p.name,
            image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`
          };
        });

        setPokemons(list);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchPokemons();
  }, []);

  if (loading) return <h2>Cargando...</h2>;

  return (
    <div className="App">
      <h1>Pokédex</h1>
      <div className="grid">
        {pokemons.map((p) => (
          <div key={p.id} className="card">
            <img src={p.image} alt={p.name} />
            <p>{p.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
