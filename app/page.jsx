import Link from 'next/link';
import './app.css';
import PokedexSearch from './PokedexSearch';

export default async function Home({ searchParams }) {
  const { search = '' } = await searchParams;
  const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=100');
  const data = await res.json();
  const pokemons = data.results.map((pokemon, index) => ({
    id: index + 1,
    name: pokemon.name,
  }));

  return (
    <div className="pokedex-container">
      <h1>Pokédex</h1>
      <p>The first 100 pokemons, straight from PokéAPI.</p>

      <PokedexSearch pokemons={pokemons} initialSearch={search} />

    </div>
  );
}