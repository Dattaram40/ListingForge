import { NextRequest, NextResponse } from 'next/server';
import { runListingTeam } from '@/lib/agents';
export const runtime = 'nodejs';
export const maxDuration = 60;

const platforms = new Set(['Amazon', 'Flipkart', 'Meesho', 'Shopify', 'Generic marketplace']);
const imageDataPattern = /^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/]+={0,2}$/;

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Request body must be valid JSON.' }, { status: 400 });
  }

  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return NextResponse.json({ error: 'Request body must be a JSON object.' }, { status: 400 });
  }

  const input = body as Record<string, unknown>;
  const notes = typeof input.notes === 'string' ? input.notes.slice(0, 5000) : '';
  const platform = typeof input.platform === 'string' ? input.platform : 'Amazon';
  const imageName = typeof input.imageName === 'string' ? input.imageName.slice(0, 160) : undefined;
  const hasImageData = input.imageData !== undefined;
  const imageData = typeof input.imageData === 'string' ? input.imageData : undefined;

  if (!platforms.has(platform)) {
    return NextResponse.json({ error: 'Choose a supported marketplace.' }, { status: 400 });
  }
  if (hasImageData && (!imageData || imageData.length >= 4_000_000 || !imageDataPattern.test(imageData))) {
    return NextResponse.json({ error: 'Upload a JPG, PNG, or WEBP image smaller than 2.8 MB.' }, { status: 400 });
  }
  if (!notes.trim() && !imageData) {
    return NextResponse.json({ error: 'Add product notes or upload a product photo to get started.' }, { status: 400 });
  }

  try {
    const result = await runListingTeam({ notes, platform, imageName, imageData });
    return NextResponse.json(result);
  } catch (error) {
    console.error('Listing generation error', error);
    return NextResponse.json({ error: 'The listing team could not complete this run. Please try again.' }, { status: 500 });
  }
}
