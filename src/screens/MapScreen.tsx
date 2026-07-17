import { useMemo, useState } from "react";
import { CircleMarker, MapContainer, Popup, TileLayer } from "react-leaflet";
import type { Activity } from "../types";
import {
  activities,
  homeNeighborhood,
  neighborhoodCoords,
  neighborhoodMapsUrl,
} from "../lib/data";
import { DetailSheet } from "../components/DetailSheet";

interface Pin {
  name: string;
  coords: [number, number];
  items: Activity[];
  isHome: boolean;
}

export function MapScreen() {
  const [selected, setSelected] = useState<Activity | null>(null);

  const pins = useMemo<Pin[]>(() => {
    const byNeighborhood = new Map<string, Activity[]>();
    for (const a of activities) {
      const list = byNeighborhood.get(a.neighborhood) ?? [];
      list.push(a);
      byNeighborhood.set(a.neighborhood, list);
    }
    return [...byNeighborhood.entries()]
      .map(([name, items]) => ({
        name,
        coords: neighborhoodCoords[name] ?? items[0].coords,
        items,
        isHome: name === homeNeighborhood,
      }))
      .sort((a, b) => b.items.length - a.items.length);
  }, []);

  return (
    <div className="flex h-full flex-col">
      <header className="mx-auto w-full max-w-lg px-4 pt-5 pb-2">
        <div className="flex items-baseline justify-between border-b-2 border-amber pb-2">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-chalk-dim">
              Fall Line · Washington DC
            </p>
            <h1 className="led font-display text-4xl font-bold uppercase tracking-wide">
              The Map
            </h1>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-wider text-chalk-dim">
            <span className="text-amber">●</span> home turf
          </p>
        </div>
      </header>

      <div className="min-h-0 flex-1">
        <MapContainer
          center={[38.905, -77.02]}
          zoom={12}
          scrollWheelZoom
          className="h-full w-full"
          attributionControl
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />
          {pins.map((pin) => (
            <CircleMarker
              key={pin.name}
              center={pin.coords}
              radius={6 + Math.sqrt(pin.items.length) * 4}
              pathOptions={
                pin.isHome
                  ? {
                      color: "#F5A623",
                      weight: 2.5,
                      fillColor: "#F5A623",
                      fillOpacity: 0.55,
                    }
                  : {
                      color: "#E8E6E1",
                      weight: 1.5,
                      fillColor: "#919D9D",
                      fillOpacity: 0.35,
                    }
              }
            >
              <Popup maxWidth={260}>
                <div className="min-w-52">
                  <p className="led !m-0 font-display text-lg leading-tight font-semibold uppercase tracking-wide">
                    {pin.name}
                    {pin.isHome && (
                      <span className="ml-1.5 font-mono text-[9px] tracking-[0.2em] text-amber">
                        Home
                      </span>
                    )}
                  </p>
                  <p className="!mt-0.5 !mb-2 font-mono text-[10px] uppercase tracking-wider text-chalk-dim">
                    {pin.items.length}{" "}
                    {pin.items.length === 1 ? "thing" : "things"} to do ·{" "}
                    <a
                      href={neighborhoodMapsUrl(pin.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="!text-amber"
                    >
                      Maps ↗
                    </a>
                  </p>
                  <ul className="!m-0 max-h-44 list-none overflow-y-auto !p-0">
                    {pin.items.map((a) => (
                      <li key={a.name} className="border-t border-edge">
                        <button
                          type="button"
                          onClick={() => setSelected(a)}
                          className="w-full py-1.5 text-left text-xs text-chalk hover:text-amber"
                        >
                          {a.name}
                          <span className="block font-mono text-[10px] text-chalk-dim">
                            {a.costText}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>

      {selected && (
        <DetailSheet activity={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  );
}
