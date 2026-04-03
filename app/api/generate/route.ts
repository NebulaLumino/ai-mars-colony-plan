import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY || process.env.DEEPSEEK_API_KEY || '', baseURL: process.env.OPENAI_API_KEY ? undefined : 'https://api.deepseek.com/v1' });
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { colonySize, missionDuration, fundingLevel, technologyReadiness, isruPreference, crewExpertiseMix, riskTolerance } = body;
    const prompt = `You are an expert Mars mission architect and space settlement planner. Generate a comprehensive Mars colony settlement plan.

## Colony Parameters
- Colony Size: ${colonySize}
- Mission Duration: ${missionDuration}
- Funding Level: ${fundingLevel}
- Technology Readiness: ${technologyReadiness}
- ISRU Preference: ${isruPreference}
- Crew Expertise Mix: ${crewExpertiseMix}
- Risk Tolerance: ${riskTolerance}

Generate a detailed report with:
# �Mars COLONY SETTLEMENT PLAN

## 1. Settlement Architecture
[Habitat design, underground vs surface, modular expansion plan, site selection rationale]

## 2. Life Support Requirements
[ECLSS design, atmospheric composition, pressure management, backup systems]

## 3. Power and Water Systems
[Power budget (solar/nuclear), water extraction from ice, recycling rates, storage]

## 4. Food Production Plan
[Greenhouse design, caloric requirements, crop selection, hydroponics/aeroponics]

## 5. Mars Surface Operations Schedule
[Daily/weekly/monthly operations timeline, EVA schedule, construction milestones]

## 6. Sustainability Assessment
[Self-sufficiency timeline, resupply frequency, failure mode analysis]

## 7. Emergency Evacuation Plan
[Abort scenarios, return vehicle readiness, medical evacuation procedures]

Format as professional markdown.`;
    const model = process.env.OPENAI_API_KEY ? 'gpt-4o' : 'deepseek-chat';
    const completion = await openai.chat.completions.create({ model, messages: [{ role: 'user', content: prompt }], max_tokens: 3000 });
    return NextResponse.json({ report: completion.choices[0]?.message?.content || 'Error generating report.' });
  } catch (error: unknown) { return NextResponse.json({ error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 }); }
}
