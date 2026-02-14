import { PokeAPI } from "./pokeapi";
import type { State } from "./state.js";

export async function CommandExplore(state: State, ...args: string[]) {
  if (args.length === 0) {
    console.log("Please provide a location area name.");
    return;
  }

  const areaName = args[0];
  console.log(`Exploring ${areaName}...`);

  try {
    const locationData = await state.api.fetchLocation(areaName);
    console.log("Found Pokemon:");
    for (const encounter of locationData.pokemon_encounters) {
      console.log(` - ${encounter.pokemon.name}`);
    }
  } catch (error) {
    console.log("Cannot fetch the location data....");
  }
}
