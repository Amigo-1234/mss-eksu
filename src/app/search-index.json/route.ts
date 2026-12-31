import { searchIndex } from "@/lib/search";

/** Built once with the site and fetched only when someone opens search. */
export async function GET() {
  return Response.json(searchIndex());
}
