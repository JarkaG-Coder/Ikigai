import type { Hono } from 'hono';

type Bindings = { 
  DB: D1Database; 
  ASSETS: Fetcher; 
  R2: R2Bucket;
  OPENAI_API_KEY?: string;
};
type App = Hono<{ Bindings: Bindings }>;

export default (app: App) => {
  app.post('/api/generate-ikigai', async (c) => {
    try {
      const { intersections } = await c.req.json();
      const apiKey = c.env.OPENAI_API_KEY;

      if (!apiKey) {
        return c.json({ 
          error: 'OpenAI API key not configured. Please add OPENAI_API_KEY in settings.',
          suggestions: []
        }, 400);
      }

      // Create prompt for AI
      const prompt = `Based on the following four intersections from an Ikigai exercise, generate 5 powerful, concise Ikigai statements that synthesize ALL FOUR areas.

PASSION (What you love + What you're good at):
${intersections.passion}

MISSION (What you love + What the world needs):
${intersections.mission}

VOCATION (What the world needs + What you can be paid for):
${intersections.vocation}

PROFESSION (What you're good at + What you can be paid for):
${intersections.profession}

The Ikigai is the CENTER where ALL FOUR intersections meet. Generate 5 complete Ikigai statements that:
- Connect elements from ALL FOUR intersections
- Are 8-15 words long
- Are specific and personal (not generic)
- Sound inspiring and purposeful
- Reflect a clear "reason for being"
- Use active, purposeful language

Return only the 5 Ikigai statements as a JSON array of strings, nothing else.`;

      // Call OpenAI API
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: 'You are a thoughtful life coach helping people discover their Ikigai - their reason for being. Generate inspiring, specific, and personal purpose statements. Always respond with valid JSON arrays only.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.85,
          max_tokens: 400,
        }),
      });

      if (!response.ok) {
        const error = await response.text();
        console.error('OpenAI API error:', error);
        return c.json({ error: 'Failed to generate suggestions', suggestions: [] }, 500);
      }

      const data = await response.json();
      const content = data.choices[0]?.message?.content || '[]';
      
      // Parse the JSON response
      let suggestions: string[] = [];
      try {
        suggestions = JSON.parse(content);
      } catch (e) {
        // If parsing fails, try to extract JSON array from the content
        const match = content.match(/\[[\s\S]*\]/);
        if (match) {
          suggestions = JSON.parse(match[0]);
        }
      }

      return c.json({ suggestions });
    } catch (error) {
      console.error('Error generating Ikigai suggestions:', error);
      return c.json({ 
        error: 'Failed to generate suggestions', 
        suggestions: [] 
      }, 500);
    }
  });
};
