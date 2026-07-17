/**
 * Trip patterns surfaced by the day-trip / weekend-trip time choices.
 * These aren't seed activities — they're standing routes out of the city.
 */
export interface TripPattern {
  name: string;
  kind: ("dayTrip" | "weekendTrip")[];
  how: string;
  note: string;
  mapsQuery: string;
}

export const TRIP_PATTERNS: TripPattern[] = [
  {
    name: "Shenandoah National Park",
    kind: ["dayTrip"],
    how: "Rental car or Zipcar · ~1.5h each way",
    note: "Skyline Drive. The peak-foliage window opens around Oct 17 — book the car before everyone else does.",
    mapsQuery: "Shenandoah National Park, VA",
  },
  {
    name: "New York City",
    kind: ["dayTrip", "weekendTrip"],
    how: "Amtrak or bus from Union Station · ~3.5h",
    note: "Union Station is your Metro stop already. Book Amtrak 2–3 weeks out for sane prices.",
    mapsQuery: "Penn Station, New York, NY",
  },
  {
    name: "Charleston, SC",
    kind: ["weekendTrip"],
    how: "Fly from DCA · ~1.5h",
    note: "His city. Alternate visits so the semester doesn't become all-DC-all-the-time.",
    mapsQuery: "Charleston, SC",
  },
  {
    name: "Atlanta, GA",
    kind: ["weekendTrip"],
    how: "Fly from DCA · ~2h",
    note: "Home base. A weekend home in October or November resets more than you'd expect.",
    mapsQuery: "Atlanta, GA",
  },
];
