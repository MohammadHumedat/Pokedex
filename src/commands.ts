// this is the registry file containes all the commands presentation

import { commandExit } from "./command_exit.js";
import { commandHelp } from "./command_help.js";
import { commandMap } from "./command_map.js";
import { commandMapb } from "./command_mapb.js";
import { commandClear } from "./command_clear.js";
import type { CLICommand } from "./state.js";
import { CommandExplore } from "./command_explore.js";
import { commandCatch } from "./command_catch.js";
import { CommandInspect } from "./command_inspect.js";
import { commandPokedex } from "./command_pokedex.js";

export function getCommands(): Record<string, CLICommand> {
  return {
    help: {
      name: "help",
      description: "Displays a help message",
      callback: commandHelp,
    },
    exit: {
      name: "exit",
      description: "Exit the Pokedex",
      callback: commandExit,
    },
    map: {
      name: "map",
      description: "Displays the names of 20 location areas",
      callback: commandMap,
    },
    mapb: {
      name: "mapb",
      description: "Displays the previous 20 location areas",
      callback: commandMapb,
    },
    clear: {
      name: "clear",
      description: "Clears the terminal screen",
      callback: commandClear,
    },
    explore: {
      name: "explore",
      description: "List all Pokemon in a given area",
      callback: CommandExplore,
    },
    catch: {
      name: "catch <pokemon_name>",
      description: "Attempt to catch a pokemon and add it to your pokedex",
      callback: commandCatch,
    },
    inspect: {
      name: "inspect",
      description: "View details about a caught pokemon",
      callback: CommandInspect,
    },
    pokedex: {
  name: "pokedex",
  description: "Display all caught Pokemon in your Pokedex",
  callback: commandPokedex,
},
  };
}
