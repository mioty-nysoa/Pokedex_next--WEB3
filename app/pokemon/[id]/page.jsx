import Link from 'next/link';
import { notFound } from 'next/navigation';
import '../../app.css';

export default async function PokemonDetailPage({ params }) {
  const { id } = await params;

  const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`, {
    signal: AbortSignal.timeout(8000),
  });

  if (!res.ok) {
    notFound();
  }

  const pokemon = await res.json();
  const imgUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`;
  const types = pokemon.types.map((t) => t.type.name);

  return (
    <div className="pokedex-container">
      
      <div className="detail-card">
        <span className="card-id">#{pokemon.id}</span>
        <h1 className="detail-title">{pokemon.name}</h1>

        <img
          src={imgUrl}
          alt={pokemon.name}
          width={240}
          height={240}
          className="detail-img"
        />

        <div className="detail-types">
          {types.map((type) => (
            <span key={type} className="type-badge">
              {type}
            </span>
          ))}
        </div>

        <div className="detail-meta">
          <p>Taille : {(pokemon.height / 10).toFixed(1)} m</p>
          <p>Poids : {(pokemon.weight / 10).toFixed(1)} kg</p>
        </div>
      </div>
      <Link href="/" className="back-link">
        ← Retour au Pokédex
      </Link>
    </div>
    
  );
}