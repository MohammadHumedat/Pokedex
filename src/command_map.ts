import type { State } from "./state.js";

export async function commandMap(state: State) {
  try {
    const data = await state.api.fetchLocations(state.nextLocationsURL || undefined);
    
    
    state.nextLocationsURL = data.next;
    state.prevLocationsURL = data.previous;

   
    for (const area of data.results) {
      console.log(area.name);
    }
  } catch (err) {
    console.error("Error fetching locations:", err);
  }
}