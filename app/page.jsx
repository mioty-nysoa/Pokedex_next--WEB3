import Link from 'next/link';
import './app.css';

export default async function Home() {
  const res = await fetch('https://pokeapi.co/api/v2/pokemon?limit=100');
  const data = await res.json();
  const pokemons = data.results;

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
            <Link key={id} href={`/pokemon/${id}`} className="card">
              <span className="card-id">{paddedId}</span>
              <img
                src={imgUrl}
                alt={pokemon.name}
                width={150}
                height={150}
                className="card-img"
              />
              <h3 className="card-name">{pokemon.name}</h3>
            </Link>
          );
        })}
      </div>
    </div>
  );
}