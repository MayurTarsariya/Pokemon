import { useEffect, useState } from "react";
import { PokemonCards } from "./PokemonCards";

export const Pokemon = () => {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");

  const api = "https://pokeapi.co/api/v2/pokemon?limit=100";

  const fetchPokemon = async () => {
    try {
      const res = await fetch(api);
      const data = await res.json();
      const detailedPokemonData = data.results.map(async (curPokemon) => {
        const res = await fetch(curPokemon.url);
        const data = await res.json();
        return data;
      });
      const detailedResponse = await Promise.all(detailedPokemonData);
      setPokemon(detailedResponse);
      setLoading(false);
    } catch (err) {
      setLoading(false);
      setError(err); // Fix: Set the error state to the caught error
    }
  };

  useEffect(() => {
    fetchPokemon();
  }, []);

  // FILTER FUNCTIONALITY
  const filteredPokemon = pokemon.filter((curPokemon) => {
    return curPokemon.name.toLowerCase().includes(search.toLowerCase());
  });

  if (loading) {
    return (
      <section className="container">
        <header>
          <h1>Loading...</h1>
        </header>
      </section>
    );
  }

  if (error) {
    return (
      <section className="container">
        <header>
          <h1>Error: {error.message}</h1>
        </header>
      </section>
    );
  }

  return (
    <>
      <section className="container">
        <header>
          <h1>Let&#39;s Catch Pokémon</h1>
        </header>
        <div className="pokemon-search">
          <input
            type="text"
            placeholder="Search Pokémon..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
            }}
            name="pokemon"
          />
        </div>
        <div className="cards">
          {filteredPokemon.length > 0 ? filteredPokemon.map((curPokemon) => {
            return (
              <PokemonCards key={curPokemon.id} pokemonData={curPokemon} />
            );
          }) : (
            <div className="not-found">
              <h1>No Pokémon found!</h1>
            </div>
          )}
        </div>
      </section>
    </>
  );
};
