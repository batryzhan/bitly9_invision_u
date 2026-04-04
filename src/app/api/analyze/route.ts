import { NextRequest, NextResponse } from "next/server";

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions";
const MODEL = "google/gemma-3-4b-it:free";

function essayPrompt(text: string) {
  return `You are an expert candidate evaluator for inVision U, a scholarship program by inDrive in Kazakhstan. Analyze the following candidate essay and return ONLY a valid JSON object (no markdown, no code blocks, no extra text).

Evaluation criteria (score 0-100 for each):
1. "leadership": Evidence of leadership potential, initiative, and ability to inspire others
2. "motivation": Clarity of goals, passion, and genuine drive to grow
3. "authenticity": How genuine and original the writing feels. Flag possible AI-generated patterns (generic phrases, overly perfect structure, lack of personal voice)
4. "communication": Clarity, coherence, and effectiveness of expression
5. "skills": Relevant skills, experiences, and achievements mentioned

Also provide:
6. "overall": Overall score (weighted average)
7. "summary": A 2-3 sentence summary of the candidate's profile
8. "aiLikelihood": A score 0-100 estimating likelihood of AI-generated content (0 = definitely human, 100 = likely AI)
9. "strengths": Array of 3 strength points
10. "weaknesses": Array of 2-3 areas for improvement

Text to analyze:
"""${text}"""`;
}

function cvPrompt(text: string) {
  return `You are an expert candidate evaluator for inVision U, a scholarship program by inDrive in Kazakhstan. Analyze the following candidate CV/resume and return ONLY a valid JSON object (no markdown, no code blocks, no extra text).

Evaluation criteria (score 0-100 for each):
1. "leadership": Evidence of leadership roles and initiative
2. "motivation": Growth trajectory and ambition shown through career/academic choices
3. "authenticity": Consistency, realistic achievements, no obvious fabrication
4. "communication": How well the CV is structured and presented
5. "skills": Breadth and depth of skills and competencies

Also provide:
6. "overall": Overall score (weighted average)
7. "summary": A 2-3 sentence summary of the candidate's profile
8. "growthTrajectory": Assessment of the candidate's growth path (0-100)
9. "strengths": Array of 3 strength points
10. "weaknesses": Array of 2-3 areas for improvement

CV to analyze:
"""${text}"""`;
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.OPENROUTER_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "OpenRouter API key not configured" },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const { text, type } = body as { text: string; type: "essay" | "cv" };

    if (!text || text.length < 20) {
      return NextResponse.json(
        { error: "Text must be at least 20 characters" },
        { status: 400 }
      );
    }

    const prompt = type === "cv" ? cvPrompt(text) : essayPrompt(text);

    const response = await fetch(OPENROUTER_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "HTTP-Referer": process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
        "X-Title": "Bitly9",
      },
      body: JSON.stringify({
        model: MODEL,
        messages: [{ role: "user", content: prompt }],
        max_tokens: 1024,
        temperature: 0.3,
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      return NextResponse.json(
        { error: `OpenRouter API error: ${errorData.error?.message || response.statusText}` },
        { status: response.status }
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content || "";

    // Try to parse JSON from the response
    let parsed;
    try {
      // Find JSON in the response (handle markdown code blocks)
      const jsonMatch = content.match(/```(?:json)?\s*(\{[\s\S]*?\})\s*```/) ||
                        content.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsed = JSON.parse(jsonMatch[1]);
      } else {
        throw new Error("No JSON found");
      }
    } catch {
      // Fallback: generate default response
      parsed = {
        leadership: 50,
        motivation: 50,
        authenticity: 50,
        communication: 50,
        skills: 50,
        overall: 50,
        summary: "Unable to parse analysis. Please try again.",
        aiLikelihood: 20,
        growthTrajectory: 50,
        strengths: ["Could not analyze"],
        weaknesses: ["Retry with more text"],
      };
    }

    return NextResponse.json(parsed);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unknown error" },
      { status: 500 }
    );
  }
}
