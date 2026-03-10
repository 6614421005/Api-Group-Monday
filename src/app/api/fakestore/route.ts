import { NextResponse } from "next/server";

type FakeStoreRating = { rate?: number; count?: number };

type FakeStoreProduct = {
  id?: number;
  title?: string;
  price?: number;
  description?: string;
  category?: string;
  image?: string;
  rating?: FakeStoreRating;
};

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const limit = (searchParams.get("limit") || "").trim(); // เช่น 5
  const sort = (searchParams.get("sort") || "").trim();   // asc | desc

  const url = new URL("https://fakestoreapi.com/products");
  if (limit) url.searchParams.set("limit", limit);
  if (sort) url.searchParams.set("sort", sort);

  const res = await fetch(url.toString(), { cache: "no-store" });
  const data = (await res.json()) as FakeStoreProduct[] | { message?: string };

  if (!res.ok) {
    return NextResponse.json(
      { error: "FakeStore API error", details: data },
      { status: res.status }
    );
  }

  const items = (Array.isArray(data) ? data : []).map((p) => ({
    id: p.id ?? 0,
    title: p.title ?? "",
    price: p.price ?? 0,
    category: p.category ?? "",
    image: p.image ?? "",
    rate: p.rating?.rate ?? 0,
    count: p.rating?.count ?? 0,
  }));

  return NextResponse.json({ items });
}