export type TempBand = "warm" | "chilly" | "cold";
export type Company = "solo" | "date" | "group";

export interface Activity {
  name: string;
  neighborhood: string;
  metroLine: string;
  access: string;
  paid: boolean;
  costText: string;
  company: Company[];
  indoor: boolean;
  months: number[];
  hours: number;
  tempBands: TempBand[];
  category: string;
  url: string;
  note: string;
  free: boolean;
  coords: [number, number];
  city: string;
}

export interface Place {
  address: string;
  coords: [number, number] | null;
  note: string;
}

export interface CityInfo {
  label: string;
  home: Place;
  work: Place;
  transport: string[];
  neighborhoods: Record<string, [number, number]>;
}

export interface Seed {
  meta: {
    user: string;
    window: { start: string; end: string };
    activeCity: string;
    note: string;
  };
  cities: Record<string, CityInfo>;
  activities: Activity[];
}

/** UI filter choices for the Now screen */
export type CompanyChoice = "solo" | "twoThree" | "group" | "date";
export type TimeChoice = "hour" | "halfDay" | "allDay" | "dayTrip" | "weekendTrip";
export type BudgetChoice = "anything" | "free";
