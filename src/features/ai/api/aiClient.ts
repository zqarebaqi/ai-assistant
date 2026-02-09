// import type { AiFormValues } from "../components/AiForm";

// export type AiAsset =
//   | { type: "image"; url: string; id?: string }
//   | { type: "video"; url: string; id?: string };

// export type AiResponse = {
//   requestId?: string;
//   assets?: AiAsset[];
//   text?: string;
//   meta?: Record<string, any>;
// };

// export async function generateAi(payload: AiFormValues): Promise<AiResponse> {
//   const url = process.env.NEXT_PUBLIC_N8N_WEBHOOK_URL;
//   if (!url) throw new Error("NEXT_PUBLIC_N8N_WEBHOOK_URL is not set");

//   const res = await fetch(url, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(payload),
//   });

//   if (!res.ok) {
//     const msg = await res.text().catch(() => "");
//     throw new Error(msg || `Request failed: ${res.status}`);
//   }

//   return res.json();
// }

import type { AiFormValues } from "../components/AiForm";

export type AiAsset =
  | { type: "image"; url: string; id?: string }
  | { type: "video"; url: string; id?: string };

export type AiResponse = {
  requestId?: string;
  assets?: AiAsset[];
  text?: string;
  meta?: Record<string, any>;
};

export async function generateAi(payload: AiFormValues): Promise<AiResponse> {
  const res = await fetch("/api/n8n", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => "");
    throw new Error(msg || `Request failed: ${res.status}`);
  }

  const contentType = res.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return res.json();
  }

  const text = await res.text();
  return { text };
}
