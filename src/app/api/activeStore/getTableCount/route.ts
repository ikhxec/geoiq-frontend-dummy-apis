import {
  // NextRequest,
  NextResponse,
} from "next/server";

export interface Payload {
  location_id: number;
  page: number;
  limit: number;
  view_list_type: string;
  compare_metric_type_id: number;
  sort_id: number;
  filters: {
    [key: string]: number | number[] | string[] | string;
  };
  monitor_id: number;
}

export interface ResponseData {
  data: {
    total_rows: number;
  };
  status: number;
  message: string;
}

export async function POST() {
  // req: NextRequest
  try {
    // //eslint-disable-next-line
    // const payload: Payload = await req.json();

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
    const totalRows = data.count; // Extracting the 'count' field from the response

    const result: ResponseData = {
      data: { total_rows: totalRows },
      status: 200,
      message: "Success from Vinay",
    };

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      {
        data: { total_rows: 0 },
        status: 500,
        message: "Vinay says Internal Server Error",
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return new Response("Vinay say getTableCount is only post", { status: 405 });
}
