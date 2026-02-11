import {
  // NextRequest,
  NextResponse,
} from "next/server";

export async function POST() {
// req: NextRequest
  // const { visitorId, requestId } = await req.json();

  const isBad = Math.random() < 0.1;

  return NextResponse.json({
    botDetection: {
      bot: {
        result: isBad ? "bad" : "good",
      },
    },
  });
}

export async function GET() {
  return new Response("Vinay says I dont care", { status: 405 });
}
