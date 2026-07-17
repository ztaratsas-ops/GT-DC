import { useEffect, useState } from "react";
import { city } from "./data";
import type { TempBand } from "../types";

/** ≥68 warm · 48–67 chilly · <48 cold */
export function bandForTemp(f: number): TempBand {
  if (f >= 68) return "warm";
  if (f >= 48) return "chilly";
  return "cold";
}

export interface WeatherState {
  status: "loading" | "ok" | "error";
  tempF: number | null;
  band: TempBand | null;
}

export function useWeather(): WeatherState {
  const [state, setState] = useState<WeatherState>({
    status: "loading",
    tempF: null,
    band: null,
  });

  useEffect(() => {
    const [lat, lng] = city.home.coords ?? [38.8899, -76.9967];
    const url =
      `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}` +
      `&current=temperature_2m&temperature_unit=fahrenheit`;
    let cancelled = false;
    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`weather ${r.status}`);
        return r.json();
      })
      .then((json: { current?: { temperature_2m?: number } }) => {
        const t = json.current?.temperature_2m;
        if (cancelled) return;
        if (typeof t !== "number") throw new Error("weather shape");
        setState({ status: "ok", tempF: Math.round(t), band: bandForTemp(t) });
      })
      .catch(() => {
        if (!cancelled) setState({ status: "error", tempF: null, band: null });
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
