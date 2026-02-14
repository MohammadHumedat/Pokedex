import type { State } from "./state.js";

export async function commandMapb(state: State) {
  if (!state.prevLocationsURL) {
    console.log("you're on the first page");
    return;
  }

  try {
    const data = await state.api.fetchLocations(state.prevLocationsURL);
    
    state.nextLocationsURL = data.next;
    state.prevLocationsURL = data.previous;

    for (const area of data.results) {
      console.log(area.name);
    }
  } catch (err) {
    console.error("Error fetching locations:", err);
  }
}