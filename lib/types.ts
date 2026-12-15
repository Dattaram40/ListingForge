export type Listing = {
  title: string; description: string; category: string; brand: string; price: string;
  currency: string; sku: string; condition: string; material: string; color: string;
  dimensions: string; weight: string; tags: string[]; bullets: string[];
  seoTitle: string; seoDescription: string; platform: string;
  compliance: { status: 'Pass' | 'Review' | 'Fix'; note: string }[];
  score: number; improvements: string[]; confidence: number;
};
export type AgentLog = { name: string; role: string; status: 'completed' | 'review'; detail: string; duration: string };
export type GenerateResponse = { listing: Listing; agents: AgentLog[]; mode: 'ai' | 'demo' | 'mixed'; sources: string[] };
