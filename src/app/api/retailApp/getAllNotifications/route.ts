import { NextRequest, NextResponse } from "next/server";

// Payload type definition
export interface PayloadData {
  offset: number;
  items_per_page: number;
}

// Response type definition
export interface ResponseData {
  data: {
    list: {
      id: string;
      title: string;
      description: string;
      action: string;
      tag: string;
      timestamp: string;
      image: string;
    }[];
  };
  status: number;
  message: string;
}

type Pokemon = {
  name: string;
  url: string;
};

// Helper function to calculate relative time
const getRelativeTime = (date: Date): string => {
  const now = new Date();
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000); // difference in seconds

  if (diff < 60) return "now";
  const minutes = Math.floor(diff / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
};

// POST Handler
export async function POST(req: NextRequest) {
  try {
    const body = await req.text();
    if (!body) {
      return NextResponse.json(
        {
          data: { list: [] },
          status: 400,
          message: "Vinay says invalid request: body is empty",
        },
        { status: 400 }
      );
    }

    const payload: PayloadData = JSON.parse(body);

    // Check if offset or limit is missing
    if (payload.offset === undefined || payload.items_per_page === undefined) {
      return NextResponse.json(
        {
          data: { list: [] },
          status: 400,
          message: "Vinay says invalid request: offset or limit is missing",
        },
        { status: 400 }
      );
    }

    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon?offset=${payload.offset}&limit=${payload.items_per_page}`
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

    const data = await response.json();

    const result: ResponseData = {
      data: {
        list: data.results.map((pokemon: Pokemon) => {
          const timestamp = new Date();
          return {
            id: pokemon.url.split("/").slice(-2, -1)[0],
            title: `Vinay caught ${pokemon.name}`,
            description: `Vinay says this is a wild ${pokemon.name} ready for battle!`,
            action: pokemon.url,
            tag: pokemon.name,
            timestamp: getRelativeTime(timestamp),
            image: pokemon.name,
          };
        }),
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
