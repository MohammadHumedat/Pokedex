
import type { State } from "./state.js";

export async function commandCatch(state: State, ...args: string[]) {
  if (args.length === 0) {
    console.log("Please provide a pokemon name.");
    return;
  }

  const pokemonName = args[0].toLowerCase();
  console.log(`Throwing a Pokeball at ${pokemonName}...`);

  try {
    const pokemon = await state.api.fetchPokemon(pokemonName);
    
  
    const catchChance = Math.random() * 250;
    
    if (catchChance > pokemon.base_experience) {
      console.log(`${pokemonName} was caught!`);
      state.pokedex[pokemonName] = pokemon; 
    } else {
      console.log(`${pokemonName} escaped!`);
    }
  } catch (err) {
    console.log("Error: Could not find that Pokemon.");
  }
}