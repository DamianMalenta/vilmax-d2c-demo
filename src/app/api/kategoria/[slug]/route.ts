import { NextResponse } from "next/server";
import { getProductsByCategory, getCategoryBySlug } from "@/lib/master-json";

export async function GET(
  _req: Request,
  ctx: RouteContext<"/api/kategoria/[slug]">,
) {
  const { slug } = await ctx.params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return NextResponse.json(
      { error: "Category not found", slug },
      { status: 404 },
    );
  }

  const products = getProductsByCategory(slug);

  return NextResponse.json(
    { category, products },
    {
      headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" },
    },
  );
}
