export const onRequestPost: PagesFunction = async (context) => {
  try {
    const env = context.env as { OPENAI_API_KEY?: string };
    const apiKey = env.OPENAI_API_KEY;
    if (!apiKey) return new Response(JSON.stringify({ error: "Missing OPENAI_API_KEY" }), { status: 500, headers: { "Content-Type": "application/json" } });
    const reqBody = await context.request.json().catch(() => ({}));
    let prompt = "";
    if ("generate-suggestions" === "generate-suggestions") {
      const answers = reqBody.answers ?? {};
      const intersectionType = reqBody.intersectionType ?? "";
      const categories = reqBody.categories ?? [];
      prompt = `You are helping a user explore Ikigai intersections.
      Answers: ${JSON.stringify(answers)}
      Intersection: ${intersectionType}
      Categories: ${JSON.stringify(categories)}
      Generate 6–12 concise, practical suggestions as a JSON array of strings. Output JSON only.`;
    } else {
      const intersections = reqBody.intersections ?? {};
      prompt = `You are helping a user synthesize their Ikigai.
      Intersections: ${JSON.stringify(intersections)}
      Propose 5–10 candidate Ikigai statements as a JSON array of short strings (max 15 words each). Output JSON only.`;
    }
    const resp = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Authorization": `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "Always return only valid JSON arrays. No prose." },
          { role: "user", content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 350
      })
    });
    if (!resp.ok) return new Response(JSON.stringify({ error: "OpenAI error", details: await resp.text() }), { status: 500, headers: { "Content-Type": "application/json" } });
    const data = await resp.json();
    const text = data.choices?.[0]?.message?.content ?? "[]";
    let suggestions = [];
    try { suggestions = JSON.parse((text.match(/\[[\s\S]*\]/) || [ "[]" ])[0]); } catch { suggestions = []; }
    return new Response(JSON.stringify({ suggestions }), { headers: { "Content-Type": "application/json" } });
  } catch (err) {
    return new Response(JSON.stringify({ error: "Server error", details: String(err) }), { status: 500, headers: { "Content-Type": "application/json" } });
  }
};