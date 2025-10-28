import type { Hono } from 'hono';

type Bindings = { 
  DB: D1Database; 
  ASSETS: Fetcher; 
  R2: R2Bucket;
  OPENAI_API_KEY?: string;
};
type App = Hono<{ Bindings: Bindings }>;

export default (app: App) => {
  app.post('/api/generate-suggestions', async (c) => {
    try {
      const { answers, intersectionType, categories } = await c.req.json();
      const apiKey = c.env.OPENAI_API_KEY;

      if (!apiKey) {
        return c.json({ 
          error: 'OpenAI API key not configured. Please add OPENAI_API_KEY in settings.',
          suggestions: []
        }, 400);
      }

      // Filter answers by relevant categories
      const relevantAnswers: Record<string, string[]> = {};
      categories.forEach((category: string) => {
        relevantAnswers[category] = [];
        Object.entries(answers).forEach(([questionId, answer]) => {
          if (questionId.startsWith(category)) {
            const answerLines = (answer as string).split('\n').filter(line => line.trim());
            relevantAnswers[category].push(...answerLines);
          }
        });
      });

      // Create prompt for AI
      const prompt = `Based on the following answers from an Ikigai exercise, generate 5 specific, personalized suggestions for the "${intersectionType}" intersection.

${Object.entries(relevantAnswers).map(([cat, answers]) => 
  `${cat.toUpperCase().replace(/-/g, ' ')}:\n${answers.map(a => `- ${a}`).join('\n')}`
).join('\n\n')}

The "${intersectionType}" is the intersection of these two areas. Generate 5 concrete, specific suggestions that combine elements from BOTH categories. Each suggestion should:
- Be 3-8 words long
- Be specific and actionable
- Naturally combine both areas
- Feel personalized to the answers provided
- Be realistic and achievable

Return only the 5 suggestions as a JSON array of strings, nothing else.`;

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
              content: 'You are a helpful assistant that generates personalized Ikigai suggestions. Always respond with valid JSON arrays only.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.8,
          max_tokens: 300,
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
      console.error('Error generating suggestions:', error);
      return c.json({ 
        error: 'Failed to generate suggestions', 
        suggestions: [] 
      }, 500);
    }
  });
};
