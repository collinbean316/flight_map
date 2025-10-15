import "./styles.css";
import "leaflet/dist/leaflet.css";
import { initMap, plotFlights, fitToFlights, animateRoute } from "./map";
import { SAMPLE_FLIGHTS, type Flight } from "./data";

const map = initMap("map");

// initial plot
let flights: Flight[] = SAMPLE_FLIGHTS.slice();
let plotted = plotFlights(map, flights);

// UI wiring
const fileInput = document.getElementById("fileInput") as HTMLInputElement | null;
const fitBtn = document.getElementById("fitBtn") as HTMLButtonElement | null;
const playAllBtn = document.getElementById("playAllBtn") as HTMLButtonElement | null;

if (fitBtn) {
  fitBtn.addEventListener("click", () => {
    fitToFlights(map, flights);
  });
}

if (fileInput) {
  fileInput.addEventListener("change", async (ev) => {
    const f = fileInput.files?.[0];
    if (!f) return;
    try {
      const text = await f.text();
      const parsed = JSON.parse(text) as Flight[];
      // basic validation: require id and route
      const valid = Array.isArray(parsed) && parsed.every((p) => p.id && Array.isArray(p.route));
      if (!valid) {
        alert("Invalid format. Expected array of {id, route:[ [lat,lng], ... ] }");
        return;
      }

      // clear existing layers
      Object.values(plotted).forEach((layer) => map.removeLayer(layer.layerGroup));

      flights = parsed;
      plotted = plotFlights(map, flights);
      fitToFlights(map, flights);
    } catch (err) {
      console.error(err);
      alert("Failed to parse file: " + (err as Error).message);
    }
  });
}

// simple "play" that animates each flight in sequence
if (playAllBtn) {
  playAllBtn.addEventListener("click", async () => {
    playAllBtn!.disabled = true;
    // stop handles so we can cancel if needed
    const stopFns: Array<() => void> = [];
    for (const f of flights) {
      if (!f.route || f.route.length < 2) continue;
      const stop = animateRoute(map, f.route, { speedMsPerLeg: 300 });
      stopFns.push(stop);
      // Wait a bit before starting next but don't block UI — we use timeout-based waits
      // This is a simple sequential animation—adjust timing as desired
      await new Promise((r) => setTimeout(r, Math.max(800, f.route.length * 200)));
    }
    // stop all animations
    stopFns.forEach((s) => s());
    playAllBtn!.disabled = false;
  });
}

// fit initially
fitToFlights(map, flights);

// Add a layers panel so user can toggle flights
addLayerControl();

/** Create a basic layers control based on current plotted flights */
function addLayerControl() {
  const controlId = "flight-layers-control";
  // remove existing control if any
  const existing = document.getElementById(controlId);
  if (existing) existing.remove();

  const panel = document.createElement("div");
  panel.id = controlId;
  panel.style.padding = "8px";
  panel.style.marginTop = "8px";
  panel.style.background = "rgba(255,255,255,0.9)";
  panel.style.border = "1px solid #ddd";

  const title = document.createElement("div");
  title.innerText = "Flights:";
  title.style.fontWeight = "600";
  panel.appendChild(title);

  flights.forEach((f) => {
    const row = document.createElement("label");
    row.style.display = "block";
    row.style.fontSize = "13px";
    row.style.marginTop = "6px";

    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = true;
    cb.style.marginRight = "8px";
    cb.addEventListener("change", () => {
      const flightLayer = plotted[f.id];
      if (!flightLayer) return;
      if (cb.checked) {
        flightLayer.layerGroup.addTo(map);
      } else {
        map.removeLayer(flightLayer.layerGroup);
      }
    });

    const nameSpan = document.createElement("span");
    nameSpan.innerText = `${f.name ?? f.id} ${f.date ? "(" + f.date + ")" : ""}`;

    row.appendChild(cb);
    row.appendChild(nameSpan);
    panel.appendChild(row);
  });

  // append to controls
  const controls = document.getElementById("controls");
  if (controls) controls.appendChild(panel);
}
