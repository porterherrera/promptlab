import { NextRequest } from "next/server";

interface CompareRequest {
  prompt: string;
  models: string[];
}

interface ModelResponse {
  model: string;
  text: string;
  time: number;
  tokens: number;
  error?: string;
}

async function callClaude(prompt: string): Promise<ModelResponse> {
  const start = Date.now();
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY || "",
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1024,
        messages: [{ role: "user", content: prompt }],
      }),
    });
    const data = await res.json();
    const text = data.content?.[0]?.text || "No response";
    const tokens = (data.usage?.input_tokens || 0) + (data.usage?.output_tokens || 0);
    return {
      model: "Claude Sonnet",
      text,
      time: (Date.now() - start) / 1000,
      tokens,
    };
  } catch (e) {
    return {
      model: "Claude Sonnet",
      text: "",
      time: (Date.now() - start) / 1000,
      tokens: 0,
      error: e instanceof Error ? e.message : "Unknown error",
    };
  }
}

async function callGPT(prompt: string): Promise<ModelResponse> {
  const start = Date.now();
  try {
    const res = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY || ""}`,
      },
      body: JSON.stringify({
        model: "gpt-4.1",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 1024,
      }),
    });
    const data = await res.json();
    const text = data.choices?.[0]?.message?.content || "No response";
    const tokens = (data.usage?.prompt_tokens || 0) + (data.usage?.completion_tokens || 0);
    return {
      model: "GPT-4.1",
      text,
      time: (Date.now() - start) / 1000,
      tokens,
    };
  } catch (e) {
    return {
      model: "GPT-4.1",
      text: "",
      time: (Date.now() - start) / 1000,
      tokens: 0,
      error: e instanceof Error ? e.message : "Unknown error",
    };
  }
}

async function callGrok(prompt: string): Promise<ModelResponse> {
  const start = Date.now();
  try {
    const res = await fetch("https://api.x.ai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.XAI_API_KEY || ""}`,
      },
      body: JSON.stringify({
        model: "grok-3",
        messages: [{ role: "user", content: prompt }],
        max_tokens: 1024,
      }),
    });
    const data = await res.json();
    const text = data.choices?.[0]?.message?.content || "No response";
    const tokens = (data.usage?.prompt_tokens || 0) + (data.usage?.completion_tokens || 0);
    return {
      model: "Grok",
      text,
      time: (Date.now() - start) / 1000,
      tokens,
    };
  } catch (e) {
    return {
      model: "Grok",
      text: "",
      time: (Date.now() - start) / 1000,
      tokens: 0,
      error: e instanceof Error ? e.message : "Unknown error",
    };
  }
}

const modelCallers: Record<string, (prompt: string) => Promise<ModelResponse>> = {
  claude: callClaude,
  gpt: callGPT,
  grok: callGrok,
};

export async function POST(request: NextRequest) {
  try {
    const body: CompareRequest = await request.json();

    if (!body.prompt || !body.models || body.models.length === 0) {
      return Response.json(
        { error: "Missing prompt or models" },
        { status: 400 }
      );
    }

    const validModels = body.models.filter((m) => m in modelCallers);
    if (validModels.length === 0) {
      return Response.json(
        { error: "No valid models specified. Use: claude, gpt, grok" },
        { status: 400 }
      );
    }

    const results = await Promise.all(
      validModels.map((m) => modelCallers[m](body.prompt))
    );

    return Response.json({ results });
  } catch {
    return Response.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
