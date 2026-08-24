import { NextResponse } from 'next/server';
import { products } from '@/lib/data/products';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  const sort = searchParams.get('sort') || 'new';
  const category = searchParams.get('category');
  const limit = searchParams.get('limit');
  let result = [...products];
  if (category) result = result.filter((p) => p.categorySlug === category);
  switch (sort) {
    case 'price-asc': result.sort((a, b) => a.price - b.price); break;
    case 'price-desc': result.sort((a, b) => b.price - a.price); break;
  }
  if (limit) result = result.slice(0, Number(limit));
  if (id) {
    const product = result.find((entry) => entry.id === id);

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 },
      );
    }

    return NextResponse.json({ product });
  }
  return NextResponse.json({ products: result });
}
