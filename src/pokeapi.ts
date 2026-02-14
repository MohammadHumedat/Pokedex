import { Cache } from "./pokecache.js";
export type ShallowLocations = {
  count: number;
  next: string | null;
  previous: string | null;
  results: { name: string; url: string }[];
};

export type Location = {
  id: number;
  name: string;
  pokemon_encounters: {
    pokemon: {
      name: string;
      url: string;
    };
  }[];
};
export type Pokemon = {
  name: string;
  base_experience: number;
  weight: number;
  height: number;
  types: { type: { name: string } }[];
  stats: { base_stat: number; stat: { name: string } }[];
};

export class PokeAPI {
  private cache: Cache;
  private static readonly baseURL = "https://pokeapi.co/api/v2";

  constructor(cache: Cache) {
    this.cache = cache;
  }
  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;

    const cached = this.cache.get<Pokemon>(url);
    if (cached) return cached;

    const response = await fetch(url);
    if (!response.ok) throw new Error("Pokemon not found");

    const data = (await response.json()) as Pokemon;
    this.cache.add(url, data);
    return data;
  }
  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL || `${PokeAPI.baseURL}/location-area`;

    const cached = this.cache.get<ShallowLocations>(url);
    if (cached) {
      return cached;
    }

    const response = await fetch(url);
    const data = (await response.json()) as ShallowLocations;

    this.cache.add(url, data);
    return data;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;

    const cached = this.cache.get<Location>(url);
    if (cached) return cached;

    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Could not find location: ${locationName}`);
    }
    const data = (await response.json()) as Location;

    this.cache.add(url, data);
    return data;
  }
}
