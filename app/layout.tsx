import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'ListingForge — AI Catalogue Studio', description: 'Seven cooperating agents turn product notes into marketplace-ready listings, with seller approval built in.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
