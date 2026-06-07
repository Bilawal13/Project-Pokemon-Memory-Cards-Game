import { useEffect } from "react";
import { useState } from "react";
import { createConnection } from "./PokemonAPI";
import "../styles/card.css";

export default function Card({ onClick, refreshKey }) {
  const [pokemon, setPokemon] = useState(null);
  const [loaded,setLoaded] = useState(true);

  useEffect(() => {
    const fetchPokemon = async () => {
      try{
        const randomId = Math.floor(Math.random() * 1025) + 1;

      const res1 = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}`);
      const pokemonData = await res1.json();

      

      const res2 = await fetch(
        `https://pokeapi.co/api/v2/pokemon-species/${randomId}`,
      );
      const speciesData = await res2.json();

      setPokemon({
        name: pokemonData.name,
        image: pokemonData.sprites.other["official-artwork"].front_default,
        id: pokemonData.id,
        color: speciesData.color.name,
      });
      setLoaded(false);
      } catch (err) {
        console.error(err);
        setLoaded(false);
      }
    };


    fetchPokemon();
  }, [refreshKey]);


  return (
    <div
      className="PokemonCard"
      onClick= {() => onClick(pokemon.id)}
      style={{ backgroundColor: pokemon?.color || "gray" }}
    >
      {pokemon ? (
        <>
          <img
            src={loaded ? "Loading" : pokemon.image }
            alt={pokemon.name}
            className="pokemonImage"
          />
          <h2 className="pokemonName">{pokemon.name}</h2>
          <p className="pokemonID">ID: {pokemon.id}</p>
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
}
