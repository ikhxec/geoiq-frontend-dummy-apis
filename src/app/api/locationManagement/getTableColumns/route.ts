import { NextResponse } from "next/server";

export interface Column {
  data_type_id: number;
  id: string;
  title: string;
  type: "site-name" | "city-state" | "date-type" | "value" | "action";
}

export interface ResponseData {
  data: {
    columns: {
      list: Column[];
    };
  };
  status: number;
  message: string;
}

const COLUMNS: Column[] = [
  { data_type_id: 1, id: "site_name", title: "Site name", type: "site-name" },
  { data_type_id: 2, id: "city_state", title: "City/State", type: "city-state" },
  { data_type_id: 3, id: "created_on", title: "Created on", type: "date-type" },
  { data_type_id: 4, id: "created_by", title: "Created by", type: "value" },
  { data_type_id: 5, id: "competitor", title: "Competitor", type: "value" },
  { data_type_id: 6, id: "complementary", title: "Complementary", type: "value" },
  { data_type_id: 7, id: "rating", title: "Rating", type: "value" },
  { data_type_id: 8, id: "action", title: "Action", type: "action" },
];

export async function POST() {
  const result: ResponseData = {
    data: {
      columns: {
        list: COLUMNS,
      },
    },
    status: 200,
    message: "Success",
  };

  return NextResponse.json(result);
}

export async function GET() {
  return new Response("getTableColumns is POST only", { status: 405 });
}
