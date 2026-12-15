import { NextResponse } from 'next/server';
export async function GET() { return NextResponse.json({ status: 'ok', app: 'ListingForge', aiConfigured: Boolean(process.env.OPENAI_API_KEY) }); }
