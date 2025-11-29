import 'dotenv/config';
import OpenAI from 'openai';

const MODEL = process.env.OPENAI_MODEL || 'gpt-4-turbo';
const API_KEY = process.env.OPENAI_API_KEY;

const client = API_KEY ? new OpenAI({ apiKey: API_KEY }) : null;

export const aiClient = {
  isEnabled() {
    return Boolean(client);
  },

  async generateCoachPlan({ metrics, personaSummary }) {
    if (!client) throw new Error('OpenAI API key not configured');

    const system = [
      'You are CalmLane, a discreet wellbeing and productivity coach for employees.',
      'Tone: concise, kind, practical; avoid therapy claims.',
      'Output short bullet recommendations and a one-paragraph persona summary.',
      'Respect privacy; no invasive requests; never ask for secrets.',
    ].join(' ');

    const user = `
Metrics:
- Stress: ${metrics.stress}
- Fatigue: ${metrics.fatigue}
- Sleep: ${metrics.sleep}
- Mood: ${metrics.mood || 'unknown'}

Persona summary so far: ${personaSummary || 'none'}

Produce:
1) 3 quick actions (bullets) with short labels and one line each.
2) 2 gentle nudges about breaks or notification hygiene.
3) Updated persona summary (1 paragraph) based on signals.
Keep it under 120 words total.
`;

    const response = await client.chat.completions.create({
      model: MODEL,
      messages: [
        { role: 'system', content: system },
        { role: 'user', content: user }
      ],
      temperature: 0.6,
      max_tokens: 220,
    });

    const content = response.choices?.[0]?.message?.content || '';
    return { content };
  }
};

