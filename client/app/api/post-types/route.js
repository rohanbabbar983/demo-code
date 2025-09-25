import { NextResponse } from "next/server";

// Dummy data until backend is ready
const POST_TYPES = [
  { id: 1, name: "Articles", slug: "articles" },
  { id: 2, name: "News", slug: "news" },
];

export async function GET() {
  return NextResponse.json(POST_TYPES);
}
