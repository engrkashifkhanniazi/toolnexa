/**
 * Placeholder for AI content generation.
 *
 * Replace the body of this function with a real call to the Anthropic API
 * (see your backend/server route) once you're ready to go live. Keeping a
 * single function here means every AI tool on the site calls through one
 * place — wire it up once and all three tools work.
 *
 * Suggested real implementation: POST `prompt` to a server route that calls
 * https://api.anthropic.com/v1/messages with model "claude-sonnet-4-6",
 * and return `data.content` text back to the caller.
 */
export async function generateAIContent(prompt: string): Promise<string> {
  // --- DEMO STUB ---
  // Simulates network latency and returns a clearly-labeled placeholder so
  // the UI/UX can be tested end-to-end before the real API is connected.
  await new Promise((resolve) => setTimeout(resolve, 1200));

  return (
    "This is a placeholder AI response.\n\n" +
    "Connect generateAIContent() in lib/ai.ts to the Anthropic API to " +
    "replace this text with a real generated result based on your prompt:\n\n" +
    `"${prompt.slice(0, 300)}${prompt.length > 300 ? "…" : ""}"`
  );
}
