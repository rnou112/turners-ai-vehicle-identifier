// Cloudflare Worker: serves the built React app (from ./dist) and handles
// POST /vehicle, the same endpoint the Express server in /backend provides.
// Secrets: GEMINI_API_KEY (required). Optional variable: GEMINI_MODEL.

const SCHEMA = {
  type: "object",
  properties: {
    type: { type: "string" },
    make: { type: "string" },
    model: { type: "string" },
    year: { type: "string" },
  },
  required: ["type", "make", "model", "year"],
};

const PROMPT =
  "Identify the vehicle's type, make, model, and year if possible. Just mention the year if you know, don't add more exlanation.";

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/vehicle") {
      if (request.method !== "POST") {
        return new Response("Method not allowed", { status: 405 });
      }
      try {
        return Response.json(await identifyVehicle(request, env));
      } catch (err) {
        console.error(err);
        return Response.json(`❌ Vehicle identification API failed: ${err.message}`, { status: 500 });
      }
    }

    return env.ASSETS.fetch(request);
  },
};

async function identifyVehicle(request, env) {
  const form = await request.formData();
  const image = form.get("image");
  if (!image || typeof image === "string") throw new Error("No image uploaded");

  const model = env.GEMINI_MODEL || "gemini-2.5-flash";
  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": env.GEMINI_API_KEY },
      body: JSON.stringify({
        contents: [{
          parts: [
            { inlineData: { mimeType: image.type || "image/jpeg", data: toBase64(await image.arrayBuffer()) } },
            { text: PROMPT },
          ],
        }],
        generationConfig: { responseMimeType: "application/json", responseSchema: SCHEMA },
      }),
    }
  );

  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message || `Gemini returned ${res.status}`);
  return JSON.parse(data.candidates[0].content.parts[0].text);
}

function toBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}
