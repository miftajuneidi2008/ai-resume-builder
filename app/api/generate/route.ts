// app/api/chat/route.ts
import { NextRequest } from "next/server";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const { messages } = await req.json();

  const res = await fetch("https://api.together.xyz/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.TOGETHER_API_KEY}`,
    },
    body: JSON.stringify({
      // Pick a supported Llama 3.x instruct model ID from your provider
      model: "meta-llama/Meta-Llama-3.1-8B-Instruct-Turbo",
      messages,
      temperature: 0.7,
      top_p: 0.9,
      stream: true,
    }),
  });

  if (!res.ok || !res.body) {
    const body = await res.text().catch(() => "");
    return new Response(`Upstream error: ${res.status} ${body}`, { status: 500 });
    }

  return new Response(res.body, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      "Connection": "keep-alive",
    },
  });
}