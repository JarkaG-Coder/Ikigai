# Setting Up AI-Powered Suggestions

This Ikigai app includes AI-powered personalized suggestions for the intersection sections. To enable this feature, you need to add your OpenAI API key.

## Quick Setup (2 minutes)

### Step 1: Get an OpenAI API Key

1. Go to [OpenAI's Platform](https://platform.openai.com/)
2. Sign up or log in to your account
3. Navigate to [API Keys](https://platform.openai.com/api-keys)
4. Click "Create new secret key"
5. Copy your API key (it starts with `sk-`)

### Step 2: Add the API Key to Your App

1. Click the **settings icon (⚙️)** in the top right of the app
2. Go to the **"Secrets"** tab
3. Add a new secret:
   - **Key**: `OPENAI_API_KEY`
   - **Value**: Paste your OpenAI API key
4. Save the secret

### Step 3: Enjoy AI Suggestions!

Once configured, when you reach the intersection sections (Passion, Mission, Vocation, Profession), the app will automatically generate 5 personalized suggestions based on your answers from the first 16 questions.

## Features

- **Personalized**: Suggestions are generated specifically from YOUR answers
- **Context-aware**: Combines elements from both relevant categories
- **Specific**: Actionable and realistic suggestions
- **Clickable**: Click any suggestion to add it to your answer

## Cost

The app uses OpenAI's `gpt-4o-mini` model, which is very affordable:
- Approximately $0.0001 per intersection (4 intersections = ~$0.0004 total)
- You only pay for what you use

## Privacy

- Your API key is stored securely and never shared
- Your answers are sent to OpenAI only to generate suggestions
- OpenAI's API does not use your data for training by default

## Without API Key

The app works perfectly fine without an API key! You can:
- Still answer all questions
- Still find intersections (manually)
- Still generate your complete Ikigai diagram
- You just won't get the AI-powered suggestions

The generic example text will guide you instead.
