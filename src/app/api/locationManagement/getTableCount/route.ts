import { NextRequest, NextResponse } from "next/server";

export interface Payload {
  location_id: number;
  compare_metric_type_id: number;
  filters: null;
  search_key: string;
}

export interface ResponseData {
  data: {
    total_rows: number;
  };
  status: number;
  message: string;
}

export async function POST(req: NextRequest) {
  try {
    const payload: Payload = await req.json();

    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon?offset=0&limit=1`
    );

    if (!response.ok) {
      return NextResponse.json(
        {
          data: { total_rows: 0 },
          status: response.status,
          message: "Failed to fetch data from pokemon API",
        },
        { status: response.status }
      );
    }

    const data = await response.json();
    let totalRows: number = data.count;

    if (payload.search_key && payload.search_key.trim() !== "") {
      totalRows = Math.ceil(totalRows * 0.3);
    }

    const result: ResponseData = {
      data: { total_rows: totalRows },
      status: 200,
      message: "Success",
    };

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      {
        data: { total_rows: 0 },
        status: 500,
        message: "Internal Server Error",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return new Response("getTableCount is POST only", { status: 405 });
}
