import { type Interface, createInterface } from "node:readline";
import { getCommands } from "./commands.js";
import { PokeAPI } from "./pokeapi.js";
import { Cache } from "./pokecache.js";
import { Pokemon } from "./pokeapi.js";

export type CLICommand = {
  name: string;
  description: string;
  callback: (state: State, ...args: string[]) => Promise<void>;
};

export type State = {
  rl: Interface;
  commands: Record<string, CLICommand>;
  api: PokeAPI;
  nextLocationsURL: string | null;
  prevLocationsURL: string | null;
  cache: Cache;
  pokedex: Record<string, Pokemon>;
};

export function initState(): State {
  const cache = new Cache(5 * 60 * 1000);

  const rl = createInterface({
    input: process.stdin,
    output: process.stdout,
    prompt: "Pokedex > ",
  });

  return {
    rl: rl,
    commands: getCommands(),
    api: new PokeAPI(cache),
    nextLocationsURL: null,
    prevLocationsURL: null,
    cache: cache,
    pokedex: {},
  };
}
