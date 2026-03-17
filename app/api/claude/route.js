import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function POST(request) {
  try {
    const { userMessage, systemPrompt } = await request.json();

    if (!userMessage || !systemPrompt) {
      return Response.json(
        { error: "Missing userMessage or systemPrompt" },
        { status: 400 }
      );
    }

    const response = await client.messages.create({
      model: "claude-opus-4-6",
      max_tokens: 1000,
      system: systemPrompt,
      messages: [{ role: "user", content: userMessage }],
    });

    const text = response.content
      .filter((b) => b.type === "text")
      .map((b) => b.text)
      .join("");

    return Response.json({ text });
  } catch (error) {
    console.error("Claude API error:", error);
    return Response.json(
      { error: "Failed to reach Claude" },
      { status: 500 }
    );
  }
}
