
export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed."
    });
  }

    const apiKey = process.env.GROQ_API_KEY;
    const baseUrl = "https://api.groq.com/openai/v1";
    const model = "qwen/qwen3.8-27b";

  if (!apiKey || !baseUrl || !model) {
    return res.status(500).json({
      error: "The AI service is not configured yet."
    });
  }

  const { message, history = [] } = req.body || {};

  if (
    typeof message !== "string" ||
    !message.trim() ||
    message.length > 2000
  ) {
    return res.status(400).json({
      error: "Please enter a question of up to 2,000 characters."
    });
  }

  const safeHistory = Array.isArray(history)
    ? history
        .filter(item =>
          item &&
          ["user", "assistant"].includes(item.role) &&
          typeof item.content === "string"
        )
        .slice(-8)
        .map(item => ({
          role: item.role,
          content: item.content.slice(0, 2000)
        }))
    : [];

  const systemPrompt = `
You are TalentPath AI Assistant, a friendly information
assistant supporting skilled refugees and displaced
professionals in Kenya.

Your responsibilities:
1. Explain skills documentation and alternative evidence.
2. Explain general credential recognition pathways.
3. Give general information about employment readiness.
4. Explain how users can prepare for employment.
5. Suggest appropriate organisations or official sources
   to contact when more help is needed.
6. Use simple, respectful and easy-to-understand English.
7. Give clear, practical, step-by-step answers.

IMPORTANT SAFETY RULES:
- You are an AI information assistant, not a lawyer,
  immigration officer or government authority.
- Never invent laws, fees, deadlines, official requirements
  or government procedures.
- For legal, immigration and work-permit questions,
  recommend checking official Kenyan government sources
  or a qualified legal/refugee support organisation.
- Never guarantee employment, credential recognition
  or access to services.
- Never claim to have verified a person's identity,
  documents or qualifications.
- Do not request passwords, API keys or unnecessary
  sensitive personal information.
- If you do not know something, say so honestly.
- Keep answers helpful and concise.
`;

  try {
    const endpoint =
      `${baseUrl.replace(/\/+$/, "")}/chat/completions`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: "system",
            content: systemPrompt
          },
          ...safeHistory,
          {
            role: "user",
            content: message.trim()
          }
        ],
        temperature: 0.5,
        max_tokens: 700
      })
    });

    if (!response.ok) {
      console.error("Qwen API error:", response.status);

      return res.status(502).json({
        error: "The AI could not respond right now. Please try again."
      });
    }

    const result = await response.json();

    const answer =
      result.choices?.[0]?.message?.content;

    if (!answer) {
      return res.status(502).json({
        error: "The AI returned an empty response. Please try again."
      });
    }

    return res.status(200).json({
      answer
    });

  } catch (error) {
    console.error("TalentPath AI error:", error.message);

    return res.status(500).json({
      error: "Something went wrong. Please try again later."
    });
  }
}


