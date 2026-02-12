import { NextRequest, NextResponse } from "next/server";

export interface Payload {
  location_id: number;
  page: number;
  limit: number;
  view_layout_type: string;
  compare_metric_type_id: number | null;
  sort_id: string;
  search_key: string;
  filters: null;
}

export type LocationData = {
  report_id: number;
  id: number;
  lat: number;
  lng: number;
  name: string;
};

export type CityCellOptions = {
  city_name: string;
  state_name: string;
};

export type DateCellOptions = {
  date: string;
};

export type ValueCellOptions = {
  value: number | string;
};

export type RowCellOptions =
  | LocationData
  | CityCellOptions
  | DateCellOptions
  | ValueCellOptions;

export interface ResponseData {
  data: {
    list: {
      cells: RowCellOptions[];
    }[];
  };
  status: number;
  message: string;
}

interface PokemonResult {
  name: string;
  url: string;
}

const INDIAN_CITIES = [
  { city_name: "Mumbai", state_name: "Maharashtra", lat: 19.076, lng: 72.8777 },
  { city_name: "Delhi", state_name: "Delhi", lat: 28.7041, lng: 77.1025 },
  { city_name: "Bangalore", state_name: "Karnataka", lat: 12.9716, lng: 77.5946 },
  { city_name: "Hyderabad", state_name: "Telangana", lat: 17.385, lng: 78.4867 },
  { city_name: "Chennai", state_name: "Tamil Nadu", lat: 13.0827, lng: 80.2707 },
  { city_name: "Kolkata", state_name: "West Bengal", lat: 22.5726, lng: 88.3639 },
  { city_name: "Pune", state_name: "Maharashtra", lat: 18.5204, lng: 73.8567 },
  { city_name: "Ahmedabad", state_name: "Gujarat", lat: 23.0225, lng: 72.5714 },
  { city_name: "Jaipur", state_name: "Rajasthan", lat: 26.9124, lng: 75.7873 },
  { city_name: "Lucknow", state_name: "Uttar Pradesh", lat: 26.8467, lng: 80.9462 },
];

const CREATORS = [
  "Rahul Sharma",
  "Priya Patel",
  "Amit Kumar",
  "Sneha Reddy",
  "Vikram Singh",
  "Ananya Gupta",
  "Rohan Mehta",
  "Kavita Nair",
];

function randomDate2024(): string {
  const month = Math.floor(Math.random() * 12) + 1;
  const day = Math.floor(Math.random() * 28) + 1;
  return `2024-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export async function POST(req: NextRequest) {
  try {
    const payload: Payload = await req.json();

    const offset = (payload.page - 1) * payload.limit;
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${payload.limit}`
    );

    if (!response.ok) {
      return NextResponse.json(
        {
          data: { list: [] },
          status: response.status,
          message: "Failed to fetch data from pokemon API",
        },
        { status: response.status }
      );
    }

    const data = await response.json();

    const list = data.results.map((pokemon: PokemonResult, index: number) => {
      const pokemonId = parseInt(
        pokemon.url.split("/").slice(-2, -1)[0],
        10
      );
      const city = INDIAN_CITIES[(offset + index) % INDIAN_CITIES.length];
      const creator = CREATORS[(offset + index) % CREATORS.length];

      const cells: RowCellOptions[] = [
        {
          report_id: Math.floor(Math.random() * 10000),
          id: pokemonId,
          lat: city.lat,
          lng: city.lng,
          name: pokemon.name + " Store",
        } as LocationData,
        {
          city_name: city.city_name,
          state_name: city.state_name,
        } as CityCellOptions,
        {
          date: randomDate2024(),
        } as DateCellOptions,
        {
          value: creator,
        } as ValueCellOptions,
        {
          value: Math.floor(Math.random() * 20) + 1,
        } as ValueCellOptions,
        {
          value: Math.floor(Math.random() * 20) + 1,
        } as ValueCellOptions,
        {
          value: Math.floor(Math.random() * 5) + 1,
        } as ValueCellOptions,
      ];

      return { cells };
    });

    const result: ResponseData = {
      data: { list },
      status: 200,
      message: "Success",
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json(
      {
        data: { list: [] },
        status: 500,
        message: "Internal Server Error",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return new Response("getTableRows is POST only", { status: 405 });
}
