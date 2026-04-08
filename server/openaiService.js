import OpenAI from "openai";

let client = null;

function getClient() {
  if (!process.env.OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY is missing");
  }

  if (!client) {
    client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
  }

  return client;
}

function buildPrompt(userPrompt) {
  return `
You are a senior distributed systems architect.

Convert the following request into clean JSON only.

User request:
"${userPrompt}"

Return ONLY valid JSON with this exact structure:

{
  "title": "string",
  "nodes": [
    {
      "id": "string",
      "label": "string",
      "type": "client | gateway | service | database | cache | queue | external",
      "position": { "x": number, "y": number }
    }
  ],
  "edges": [
    {
      "id": "string",
      "source": "string",
      "target": "string",
      "label": "string"
    }
  ],
  "assumptions": ["string"],
  "tradeoffs": ["string"]
}

Rules:
- Keep 5 to 8 nodes maximum.
- Use realistic distributed system components.
- Spread positions left to right clearly.
- Do not include markdown fences.
- Do not include commentary outside JSON.
- Assumptions should explain design decisions clearly.
- Tradeoffs should include scalability, latency, and cost considerations.
- Keep the design practical and real-world.
`;
}

function extractJson(text) {
  const cleaned = text.trim();

  try {
    return JSON.parse(cleaned);
  } catch {
    const match = cleaned.match(/\{[\s\S]*\}/);
    if (!match) {
      throw new Error("No valid JSON object found in model output");
    }
    return JSON.parse(match[0]);
  }
}

export async function generateSystemDesign(userPrompt) {
  const openai = getClient();

  const completion = await openai.chat.completions.create({
    model: "gpt-4.1-mini",
    temperature: 0.4,
    messages: [
      {
        role: "system",
        content: "You generate structured system design JSON only.",
      },
      {
        role: "user",
        content: buildPrompt(userPrompt),
      },
    ],
  });

  const content = completion.choices?.[0]?.message?.content?.trim();

  if (!content) {
    throw new Error("Empty response from OpenAI");
  }

  console.log("Raw OpenAI output:", content);

  return extractJson(content);
}