import type { State } from "./state.js";

export async function commandClear(state: State) {
  console.clear();
}
