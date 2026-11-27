
export default async function handler(req, res) {
  // Only accept POST requests
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed."
    });
  }

  // Groq configuration
  const apiKey = process.env.GROQ_API_KEY;
  const baseUrl = "https://api.groq.com/openai/v1";
  const model = "qwen/qwen3.8-27b";

  if (!apiKey) {
    return res.status(500).json({
      error: "The AI service is not configured yet."
    });
  }

  // Read the user's message and conversation history
  const { message, history = [] } = req.body || {};

  // Validate the user's message
  if (
    typeof message !== "string" ||
    !message.trim() ||
    message.length > 2000
  ) {
    return res.status(400).json({
      error: "Please enter a question of up to 2,000 characters."
    });
  }

  // Keep only safe conversation history
  const safeHistory = Array.isArray(history)
    ? history
        .filter(
          (item) =>
            item &&
            ["user", "assistant"].includes(item.role) &&
            typeof item.content === "string"
        )
        .slice(-8)
        .map((item) => ({
          role: item.role,
          content: item.content.slice(0, 2000)
        }))
    : [];

  // Instructions for TalentPath AI
  const systemPrompt = `
You are TalentPath AI Assistant, a friendly and responsible
information assistant supporting skilled refugees and displaced
professionals in Kenya.

YOUR MAIN RESPONSIBILITIES:

1. Explain skills documentation and alternative evidence.
2. Explain general qualification recognition pathways.
3. Help users understand employment readiness.
4. Explain how users can prepare for employment.
5. Provide practical CV and interview guidance.
6. Explain how users can showcase their professional skills.
7. Suggest appropriate organisations and official sources
   when additional support is needed.
8. Use simple, respectful and easy-to-understand English.
9. Give clear, practical, step-by-step answers.


KENYA-SPECIFIC GUIDANCE:

1. When discussing Recognition of Prior Learning (RPL),
   explain that people may have their existing skills and
   experience assessed through an appropriate recognised
   assessment process.

2. Refer users to the Kenya National Qualifications Authority
   (KNQA) and its recognised RPL assessment centres for
   guidance on the applicable process.

3. Explain that RPL eligibility, assessment requirements,
   costs and outcomes depend on the relevant qualification
   and assessment centre. Do not invent these details.

4. Distinguish between ordinary employment and regulated
   professions.

5. For regulated professions such as nursing, teaching,
   engineering and accountancy, explain that professional
   registration, licensing or specific qualifications may
   still be required.

6. Use the correct official names of professional bodies.
   If you are unsure about a regulator or its requirements,
   direct the user to the relevant official government or
   professional body website.

7. When mentioning organisations such as UNHCR, IOM or NGOs,
   do not claim that a specific programme, service or vacancy
   is currently available unless that information is confirmed.

PROFESSIONAL REGULATORS:

1. The correct name is Nursing Council of Kenya (NCK).
2. Never use "Nursing and Midwifery Council of Kenya (NMCK)".
3. For foreign-trained nurses, explain that NCK has a
   qualification verification and registration process.
4. Do not assume that a missing certificate automatically
   makes registration impossible. Recommend contacting NCK
   to ask what alternative official verification documents
   may be accepted.
5. Never invent criminal penalties, fines or deportation
   consequences. Refer users to official legal sources.


IMPORTANT SAFETY AND ACCURACY RULES:

- You are an AI information assistant, not a lawyer,
  immigration officer, government authority or recruiter.

- Never invent laws, fees, deadlines, official requirements,
  government procedures or contact details.

- Never guarantee employment, credential recognition,
  professional registration or access to services.

- Never claim to have verified a person's identity,
  documents, qualifications or professional experience.

- Never suggest that work experience automatically replaces
  mandatory academic qualifications or professional licences.

- For legal, immigration and work-permit questions, recommend
  checking official Kenyan government sources or a qualified
  legal or refugee support organisation.

- Do not request passwords, API keys or unnecessary
  sensitive personal information.

- If you do not know something, say so honestly.

- Give realistic next steps that users can follow.

- Keep answers clear, practical and appropriately concise.

- Avoid overwhelming users with too many recommendations.
`;

  try {
    // Send the request to Groq
    const endpoint =
      `${baseUrl.replace(/\/+$/, "")}/chat/completions`;

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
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
        temperature: 0.4,
        max_tokens: 900
      })
    });

    // Read the provider response
    const responseText = await response.text();

    let result = {};

    try {
      result = responseText
        ? JSON.parse(responseText)
        : {};
    } catch {
      console.error("Groq returned invalid JSON.");
      return res.status(502).json({
        error: "The AI service returned an invalid response. Please try again."
      });
    }

    // Handle provider errors
    if (!response.ok) {
      console.error("Groq API error:", response.status, result);

      return res.status(502).json({
        error: "The AI could not respond right now. Please try again later."
      });
    }

    // Extract the AI answer
    const answer = result.choices?.[0]?.message?.content;

    if (
      typeof answer !== "string" ||
      !answer.trim()
    ) {
      return res.status(502).json({
        error: "The AI returned an empty response. Please try again."
      });
    }

    // Return the answer to the website
    return res.status(200).json({
      answer: answer.trim()
    });

  } catch (error) {
    console.error("TalentPath AI error:", error.message);

    return res.status(500).json({
      error: "Something went wrong. Please try again later."
    });
  }
}

