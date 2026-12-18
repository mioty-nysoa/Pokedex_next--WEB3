'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import './app.css';

export default function PokedexSearch({ pokemons, initialSearch = '' }) {
  const [search, setSearch] = useState(initialSearch);
  const router = useRouter();

  const q = search.trim().toLowerCase().replace(/^#/, '');
  const list = pokemons.filter(
    (p) => !q || p.name.includes(q) || String(p.id) === q
  );

  function onChange(e) {
    const val = e.target.value;
    setSearch(val);
    router.replace(val.trim() ? `/?search=${encodeURIComponent(val.trim())}` : '/', {
      scroll: false,
    });
  }

  return (
    <>
    <div className='search-bar'>
      <input className='search-input'
        type="search"
        value={search}
        onChange={onChange}
        placeholder="Nom ou numéro..."
      />
    </div>

      <div className="pokedex-grid">
        {list.map((p) => (
          <Link key={p.id} href={`/pokemon/${p.id}`} className="card">
            <span className="card-id">#{p.id}</span>
            <img
              src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${p.id}.png`}
              alt={p.name}
              width={150}
              height={150}
              className="card-img"
            />
            <h3 className="card-name">{p.name}</h3>
          </Link>
        ))}
      </div>
    </>
  );
}