/**
 * Gemini Service — wrapper for Google's Generative AI API.
 * Provides math-specific hint generation.
 *
 * NOTE: This is a stub for Phase 1-3.
 * Real integration will be wired in Phase 4.
 */

export async function generateHint(
  formula: string,
  context?: string
): Promise<string> {
  // Phase 4: Uncomment and implement
  //
  // const { GoogleGenerativeAI } = await import("@google/generative-ai");
  // const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
  // const model = genAI.getGenerativeModel({ model: "gemini-pro" });
  //
  // const prompt = `You are a friendly K-10 math tutor. A student is working on this formula: ${formula}.
  //   ${context ? `Context: ${context}` : ""}
  //   Give a short, encouraging hint to help them understand and solve it. Use simple language.`;
  //
  // const result = await model.generateContent(prompt);
  // return result.response.text();

  return `💡 Hint for "${formula}": Try identifying all the known values first, then substitute them into the formula step by step.`;
}
