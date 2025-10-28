# Ikigai App Features

## Overview
This interactive web application helps you discover your Ikigai (生き甲斐) - your reason for being - through a guided journey of self-reflection.

## Core Features

### 1. **16 Guided Questions** 
Answer 4 questions in each of the four core areas:
- ❤️ What You Love
- ⭐ What You Are Good At  
- 💰 What You Can Be Paid For
- 🌍 What The World Needs

Each question includes:
- Clear descriptions and prompts
- 8 clickable suggestion examples
- Multi-line answer support
- Progress tracking

### 2. **AI-Powered Personalized Suggestions** ✨
When you reach the intersection sections, the app analyzes YOUR specific answers and generates personalized suggestions.

**How it works:**
- Automatically triggered for each intersection (Passion, Mission, Vocation, Profession)
- Analyzes your answers from both relevant categories
- Generates 5 specific, actionable suggestions
- Suggestions are based on YOUR unique combination of answers
- Click any suggestion to add it to your answer

**Example:**
If you answered:
- Love: "Teaching, creating content, technology"
- Good At: "Problem solving, communication, coding"

The AI might suggest for Passion:
- "Teaching coding through video content"
- "Creating problem-solving courses online"
- "Developing educational tech tools"
- "Mentoring through technical blogging"
- "Building interactive learning platforms"

**Setup Required:**
- Needs OpenAI API key (see AI_SETUP_GUIDE.md)
- Works without it too (you just won't get AI suggestions)
- Very affordable (~$0.0004 total cost)

### 3. **Intersection Discovery**
Helps you find the overlap between areas:
- **Passion**: What you love + What you're good at
- **Mission**: What you love + What the world needs
- **Vocation**: What the world needs + What you can be paid for
- **Profession**: What you're good at + What you can be paid for

Shows your relevant answers side-by-side to help identify connections.

### 4. **Beautiful Visual Diagram**
- SVG-based Venn diagram with all four circles
- Color-coded sections with gradients
- Displays all your answers and intersections
- Shows your final Ikigai in the center
- Professional, shareable result

### 5. **Export & Share**
- **Download as PNG**: Save your complete Ikigai diagram
- **Share**: Share your Ikigai via native share or copy to clipboard
- High-quality export (2x resolution)

### 6. **Full Responsive Design**
- Beautiful on desktop (1920px)
- Perfect on mobile (tested on 390px)
- All features work on any screen size
- No horizontal scrolling
- Touch-friendly interface

### 7. **Progressive Journey**
- Navigate back and forth through questions
- Answers are preserved when going back
- Clear progress indicators
- Smooth transitions between stages
- Can't skip ahead without answering

## User Experience

### Typical Journey (10-15 minutes)

1. **Welcome** (30 seconds)
   - Learn about Ikigai
   - Understand the process
   - Start journey

2. **Questions** (5-8 minutes)
   - Answer 16 questions at your own pace
   - Use suggestions or write your own
   - One question at a time for focus

3. **Intersections** (3-5 minutes)
   - See AI-powered suggestions based on your answers
   - Find connections between categories
   - 4 intersections to explore

4. **Final Ikigai** (1-2 minutes)
   - Synthesize all intersections
   - Define your purpose
   - See your complete diagram

5. **Result** (as long as you want)
   - View beautiful diagram
   - Download or share
   - Reflect on next steps
   - Get actionable guidance

## Technical Features

- Built with React + TypeScript
- Cloudflare Workers backend
- OpenAI GPT-4o-mini for suggestions
- html2canvas for image export
- Tailwind CSS for styling
- Full PWA-ready
- No database required (session-based)

## Privacy

- All answers stored in browser session only
- Nothing saved to database
- AI suggestions: answers sent to OpenAI API only when feature is used
- OpenAI doesn't train on your data (default policy)
- No tracking or analytics
- Your API key is stored securely in environment variables

## Accessibility

- High contrast text
- Keyboard navigable
- Screen reader friendly
- Clear focus indicators
- Semantic HTML
- Touch-friendly tap targets

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari
- Mobile browsers (iOS Safari, Chrome Mobile)
