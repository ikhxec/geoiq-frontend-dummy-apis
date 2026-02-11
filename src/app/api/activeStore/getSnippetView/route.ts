import { NextResponse } from "next/server";

export interface ResponseData {
  data: {
    title: string;
    subTitle: string;
    tag: string;
    searchedOn: string;
    score: {
      value: number;
      isLoading: boolean;
    };
    highlights: Array<{ name: string; variant: string }>;
    catchmentInsights: Array<{ type: string; count: number; iconUrl: string }>;
    storeHighlights: Array<{
      name: string;
      trend: number;
      value: string | null;
    }>;
    footfallChartData: Array<{ month: string; footfall: number }>;
    cannibalisationChartData: Array<{
      storeName: string;
      cannibalisation: number;
    }>;
    lat: number;
    lng: number;
    report_id: number;
    map_boundary: string;
  };
  status: number;
  message: string;
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const id = url.searchParams.get("id");

    // Check if `id` is present in the query parameters
    if (!id) {
      return NextResponse.json(
        {
          data: null,
          status: 400,
          message: "Vinay says invalid request",
        },
        { status: 400 }
      );
    }

    // Prepare hardcoded response
    const responseData: ResponseData = {
      data: {
        title:
          "Urbanvault, 762, 19th Main Rd, Parangi Palaya, Sector 2, HSR Layout, Bengaluru, Karnataka 560102",
        subTitle: "Sector 3, HSR Layout / Bangalore",
        tag: "5 mins drive",
        searchedOn: "1631011200",
        score: {
          value: 77,
          isLoading: false,
        },
        highlights: [
          { name: "Medium footfall", variant: "warning" },
          { name: "High Spend Quotient", variant: "success" },
          { name: "Medium Growth", variant: "warning" },
          { name: "High Competitor presence", variant: "success" },
          { name: "Low Complimentary presence", variant: "danger" },
          { name: "High Total addressable market", variant: "success" },
        ],
        catchmentInsights: [
          {
            type: "competitor",
            count: 5,
            iconUrl:
              "https://frontend-static-files.geoiq.io/strapi/solid_icon_list_05d0d218cd.svg",
          },
          {
            type: "complementary",
            count: 3,
            iconUrl:
              "https://frontend-static-files.geoiq.io/strapi/solid_icon_list_4ccd38a8c8.svg",
          },
        ],
        storeHighlights: [
          { name: "Footfall growth", trend: 1, value: "10" },
          { name: "Store Popularity", trend: -1, value: "10" },
          { name: "Category Popularity", trend: 0, value: "10" },
          { name: "TAM coverage", trend: 0, value: "-" },
        ],
        footfallChartData: [
          { month: "September", footfall: 1000 },
          { month: "October", footfall: 2000 },
          { month: "November", footfall: 3000 },
        ],
        cannibalisationChartData: [
          { storeName: "Store 1 delhi", cannibalisation: 70 },
          { storeName: "Store 2 delhi", cannibalisation: 40 },
          { storeName: "Store 3 delhi", cannibalisation: 35 },
          { storeName: "Store 4 delhi", cannibalisation: 15 },
        ],
        lat: 28.643975443092557,
        lng: 77.21794301904744,
        report_id: 12345,
        map_boundary:
          '{"type": "FeatureCollection", "features": [{"id": "0", "type": "Feature", "properties": {}, "geometry": {"type": "Polygon", "coordinates": [[[77.219, 28.644163], [77.218, 28.644638], [77.217158, 28.6439], [77.217253, 28.642647], [77.219, 28.644163]]]}}]}',
      },
      status: 200,
      message: "Success from Vinay",
    };

    return NextResponse.json(responseData);
  } catch (error) {
    return NextResponse.json(
      {
        data: null,
        status: 500,
        message: `Vinay says Internal Server Error - ${error}`,
      },
      { status: 500 }
    );
  }
}

export async function POST() {
  return new Response("Vinay says getTableCount is only GET", { status: 405 });
}
