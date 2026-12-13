'use client';

import { useEffect, useState } from 'react';
import './app.css';

export default function Home() {
  const [pokemons, setPokemons] = useState([]);

  useEffect(() => {
    fetch('https://pokeapi.co/api/v2/pokemon?limit=100')
      .then((res) => res.json())
      .then((data) => setPokemons(data.results));
  }, []);

  return (
    <div className="pokedex-container">
      <h1>Pokédex</h1>
      <p>The first 100 pokemons, straight from PokéAPI.</p>

      <div className="pokedex-grid">
        {pokemons.map((pokemon, index) => {
          const id = index + 1;
          const paddedId = `#${String(id)}`;
          const imgUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;

          return (
            <div key={id} className="card">
              <span className="card-id">{paddedId}</span>
              <img
                src={imgUrl}
                alt={pokemon.name}
                width={150}
                height={150}
                className="card-img"
              />
              <h3 className="card-name">{pokemon.name}</h3>
            </div>
          );
        })}
      </div>
    </div>
  );
}