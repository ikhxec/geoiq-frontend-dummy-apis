import { NextRequest, NextResponse } from "next/server";

// Payload type definition
export interface Payload {
  location_id: number;
  page: number;
  limit: number;
  view_list_type: number;
  compare_metric_type_id: number | null;
  sort_id: number;
  monitor_id: number | null;
  filters: Record<string, number | number[] | string[] | string>;
}

// Response type definition
export interface ResponseData {
  data: {
    list: {
      data: StoreData;
      cells: RowCellOptions[];
    }[];
  };
  status: number;
  message: string;
}

export type StoreData = {
  report_id: number | null;
  id: number;
  lat: number;
  lng: number;
  name: string;
};

export type StoreCellOptions = {
  store_name: string;
  store_code: string;
  store_address: string;
  city_name: string;
  state_name: string;
};

export type IndicatorCellOptions = {
  value: string;
  trend: -1 | 1;
};

export type ValueCellOptions = {
  value: string;
};

export type CityCellOptions = {
  city_name: string;
  state_name: string;
};

export type RowCellOptions =
  | StoreCellOptions
  | IndicatorCellOptions
  | ValueCellOptions
  | CityCellOptions;

export interface Root {
  count: number;
  next: string;
  previous: string;
  results: Result[];
}

export interface Result {
  name: string;
  url: string;
}

// Helper function to render row cells
const renderRowCell = (type: string, result: Result): RowCellOptions => {
  switch (type) {
    case "store":
      return {
        store_name: result.name,
        store_code: `PK-${parseInt(result.url.split("/").slice(-2, -1)[0], 10)
          .toString()
          .padStart(3, "0")}`,
        store_address: result?.url, // Placeholder value
        city_name: "Hyderabad", // Placeholder value
        state_name: "Telangana", // Placeholder value
      };
    case "value":
      return { value: `${Math.floor(Math.random() * 20) + 1}` };
    case "trend-indicator":
      return {
        value: `${(Math.random() * 20 - 10).toFixed(2)}%`,
        trend: Math.random() < 0.5 ? -1 : 1,
      };
    case "city":
      return { city_name: "Hyderabad", state_name: "Telangana" };
    default:
      throw new Error(`Vinay says Unknown cell type: ${type}`);
  }
};

// Helper function to get columns based on view_list_type
const getColumns = (view_list_type: number) => {
  if (view_list_type === 1) {
    return [
      { title: "Store", type: "store" },
      { title: "Rating", type: "value" },
      { title: "Footfall Growth", type: "trend-indicator" },
      { title: "Change in Store Popularity(%)", type: "trend-indicator" },
      { title: "Category popularity", type: "trend-indicator" },
      { title: "% coverage against TAM", type: "trend-indicator" },
      { title: "Competitor Presence", type: "value" },
      { title: "Complementary Presence", type: "value" },
    ];
  } else {
    return [
      { title: "City", type: "city" },
      { title: "Rating", type: "value" },
      { title: "Footfall Growth", type: "trend-indicator" },
      { title: "Change in Store Popularity(%)", type: "trend-indicator" },
      { title: "Category popularity", type: "trend-indicator" },
      { title: "% coverage against TAM", type: "trend-indicator" },
      { title: "Competitor Presence", type: "value" },
      { title: "Complementary Presence", type: "value" },
    ];
  }
};

// POST Handler
export async function POST(req: NextRequest) {
  try {
    const payload: Payload = await req.json();

    const columns = getColumns(payload.view_list_type);

    const offset = (payload.page - 1) * payload.limit;
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${payload.limit}`
    );

    if (!response.ok) {
      return NextResponse.json(
        {
          data: { list: [] },
          status: response.status,
          message: "Vinay says Failed to fetch data from Pokémon API",
        },
        { status: response.status }
      );
    }

    const data: Root = await response.json();

    const result: ResponseData = {
      data: {
        list: data.results.map((pokemon) => ({
          data: {
            report_id: Math.floor(Math.random() * 1000),
            id: parseInt(pokemon.url.split("/").slice(-2, -1)[0], 10),
            lat: 12.9716,
            lng: 77.5946,
            name: pokemon.name,
          },
          cells: columns.map((header) => renderRowCell(header.type, pokemon)),
        })),
      },
      status: 200,
      message: "Vinay says Success",
    };

    return NextResponse.json(result);
  } catch (error) {
    console.error("Error:", error);
    return NextResponse.json(
      {
        data: { list: [] },
        status: 500,
        message: "Vinay says Internal Server Error",
      },
      { status: 500 }
    );
  }
}

// GET Handler
export async function GET() {
  return new Response("Vinay says Method Not Allowed", { status: 405 });
}
