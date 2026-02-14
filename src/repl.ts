import type { State } from "./state.js";

export function cleanInput(input: string): string[] {
  return input
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter((word) => word.length > 0);
}

export function startREPL(state: State) {
  state.rl.prompt();

  state.rl.on("line", async (line) => {
    const cleaned = cleanInput(line);
    if (cleaned.length === 0) {
      state.rl.prompt();
      return;
    }

    const commandName = cleaned[0];
    const args = cleaned.slice(1);

    const command = state.commands[commandName];
    if (command) {
      try {
        await command.callback(state, ...args);
      } catch (err) {
        console.error("An error occurred:", err);
      }
    } else {
      console.log("Unknown command");
    }
    state.rl.prompt();
  });
}
