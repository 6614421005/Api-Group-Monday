import { NextResponse } from "next/server";

type FakeStoreRating = {
  rate?: number;
  count?: number;
};

type FakeStoreProduct = {
  id?: number;
  title?: string;
  price?: number;
  description?: string;
  category?: string;
  image?: string;
  rating?: FakeStoreRating;
};

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const id = (params.id || "").trim();
  if (!id) {
    return NextResponse.json({ error: "Missing id" }, { status: 400 });
  }

  const url = `https://fakestoreapi.com/products/${encodeURIComponent(id)}`;

  const res = await fetch(url, { cache: "no-store" });
  const data = (await res.json()) as FakeStoreProduct | { message?: string };

  if (!res.ok) {
    return NextResponse.json(
      { error: "FakeStore API error", details: data },
      { status: res.status }
    );
  }

  // แปลง/คัดเฉพาะฟิลด์ที่อยากส่งกลับ (เหมือนเพื่อนคุณ map YouTube)
  const product: FakeStoreProduct = {
    id: (data as FakeStoreProduct).id ?? 0,
    title: (data as FakeStoreProduct).title ?? "",
    price: (data as FakeStoreProduct).price ?? 0,
    description: (data as FakeStoreProduct).description ?? "",
    category: (data as FakeStoreProduct).category ?? "",
    image: (data as FakeStoreProduct).image ?? "",
    rating: {
      rate: (data as FakeStoreProduct).rating?.rate ?? 0,
      count: (data as FakeStoreProduct).rating?.count ?? 0,
    },
  };

  return NextResponse.json({ product });
}