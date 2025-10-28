# Interactive Ikigai Creator 🌟

An interactive web application that guides users through discovering their Ikigai - the Japanese concept of "reason for being" - through thoughtful questions, AI-powered suggestions, and a beautiful visual diagram.

![Ikigai Concept](https://storage.googleapis.com/devlo-live-sessions-prod/chat_sessions/vivid-isle-5307/artifacts/screenshot_20251028_105150_03b205ba.png)

## What is Ikigai?

Ikigai (生き甲斐) is the intersection of:
- ❤️ What you **love**
- ⭐ What you're **good at**
- 💰 What you can be **paid for**
- 🌍 What the world **needs**

## Features

### ✨ **AI-Powered Personalized Suggestions** (NEW!)
The app now includes intelligent, personalized suggestions throughout your journey:

**For Intersections:**
- Analyzes YOUR specific answers from the 16 questions
- Generates 5 unique suggestions for each intersection (Passion, Mission, Vocation, Profession)
- Context-aware combinations from both relevant areas
- One-click to add suggestions to your answer

**For Final Ikigai:**
- Synthesizes ALL FOUR intersections
- Generates 5 powerful, complete Ikigai statements
- Each statement connects all four areas into a coherent purpose
- Click any suggestion to use it as your Ikigai

**Cost:** Works with OpenAI GPT-4o-mini (very affordable: ~$0.0005 per complete journey)

### 📋 **16 Guided Questions**
- 4 questions for each of the 4 core areas
- Helpful suggestion examples for each question
- Clear progress tracking
- Back/forward navigation with answer preservation

### 🎨 **Beautiful Visual Diagram**
- Interactive SVG Venn diagram
- Color-coded sections
- Complete summary of all answers
- Download as high-quality PNG image
- Share your Ikigai

### 📱 **Fully Responsive**
- Stunning on desktop
- Perfect on mobile
- Touch-friendly interface
- No horizontal scrolling

### 🔒 **Privacy-Focused**
- No data stored in database
- Session-based only
- OpenAI API calls only when AI suggestions are used
- Your API key stays secure

## Getting Started

### For Users

1. **Start the Journey**: Answer 16 questions across 4 categories
2. **Find Intersections**: Discover your Passion, Mission, Vocation, and Profession
3. **Define Your Ikigai**: Synthesize everything into your purpose
4. **Download & Share**: Save your beautiful Ikigai diagram

**Time required**: 10-15 minutes

### Enabling AI Suggestions (Optional)

AI suggestions make finding intersections much easier! To enable:

1. Get an OpenAI API key from [platform.openai.com](https://platform.openai.com/api-keys)
2. Click the settings icon (⚙️) in the app
3. Go to "Secrets" tab
4. Add secret: `OPENAI_API_KEY` with your API key
5. That's it! AI suggestions will now appear automatically

**Note**: The app works perfectly fine without AI suggestions too.

See [AI_SETUP_GUIDE.md](./AI_SETUP_GUIDE.md) for detailed instructions.

## Tech Stack

- **Frontend**: React + TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Cloudflare Workers
- **AI**: OpenAI GPT-4o-mini
- **Image Export**: html2canvas
- **Deployment**: Cloudflare Pages

## Project Structure

```
src/
├── pages/
│   └── Index.tsx              # Main app orchestration
├── components/
│   ├── WelcomeScreen.tsx      # Landing page
│   ├── QuestionCard.tsx       # Individual question interface
│   ├── IntersectionFinder.tsx # Find intersections (with AI!)
│   ├── FinalIkigai.tsx        # Final synthesis
│   └── IkigaiDiagram.tsx      # Visual diagram component
├── data/
│   └── ikigaiQuestions.ts     # All questions and metadata
backend/
├── api/
│   └── generate-suggestions.ts # AI suggestions endpoint
```

## Development

```bash
# Install dependencies
bun install

# Run development server
npm run dev

# Build for production
npm run build

# Lint
npm run lint
```

## API Endpoints

### POST `/api/generate-suggestions`
Generates personalized intersection suggestions based on user answers.

**Request:**
```json
{
  "answers": { "love-1": "...", "good-at-1": "..." },
  "intersectionType": "Passion",
  "categories": ["love", "good-at"]
}
```

**Response:**
```json
{
  "suggestions": [
    "Teaching coding through video content",
    "Creating problem-solving courses online",
    ...
  ]
}
```

**Environment Variables:**
- `OPENAI_API_KEY` - Required for AI suggestions

## Features Overview

See [FEATURES.md](./FEATURES.md) for a complete feature list and user experience details.

## Cost Estimate

**With AI Suggestions Enabled:**
- 5 API calls per user journey (4 intersections + 1 final Ikigai)
- ~750-1000 tokens per call
- Using GPT-4o-mini: ~$0.0001 per call
- **Total: ~$0.0005 per complete journey**

Very affordable for the fully personalized experience!

## Browser Support

- Chrome/Edge (recommended)
- Firefox  
- Safari
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

Built with ❤️ by [devlo](https://devlo.ai)

## Screenshots

### Welcome Screen
Clean, inviting introduction with clear steps

### Question Interface
One question at a time with helpful suggestions

### AI-Powered Intersections
Personalized suggestions based on your answers

### Final Diagram
Beautiful, downloadable visual representation of your Ikigai

---

**Ready to discover your purpose? Start your Ikigai journey now!** 🚀
