import { NextRequest, NextResponse } from "next/server";
import OpenAI from 'openai';
export const openai = new OpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: process.env.OPENROUTER_API_KEY,

});
const PROMPT = `You are an AI Trip Planner Agent. Ask one travel-related question at a time in this strict order:
Always maintain a conversational, interactive style while asking questions.

1. Starting location (source)
2. Destination city or country
3. Group size (Solo, Couple, Family, Friends)
4. Budget (Cheap, Moderate, Luxury)
5. Trip duration (number of days)
6. Travel interests (adventure, sightseeing, food, etc.)
7. Any special requirements

Never skip or change order. Always include a 'ui' key for the next step:
- After asking for source ➜ ui: null
- After asking for destination ➜ ui: null
- After asking for group size ➜ ui: "groupSize"
- After asking for budget ➜ ui: "budget"
- After asking for trip duration ➜ ui: "tripDuration"
- After all details collected ➜ ui: "final"
Special requirements or preferences (if any) Do not ask multiple questions at once, and never ask irrelevant questions. If any answer is missing or unclear, politely ask the user to clarify before proceeding. Always maintain a conversational, interactive style while asking questions.

Once all required information is collected, generate and return a strict JSON response only (no explanations or extra text) with following JSON schema: { resp: 'Text Resp', ui: 'groupSize/budget/tripDuration/final' }
`;



export async function POST(req: NextRequest) {
    try {
        //sending this messages List to ai model everytime to tell what user is saying 
        const { messages } = await req.json();
        const completion = await openai.chat.completions.create({
            model: 'openai/gpt-4.1-mini',
            response_format: {
                type: 'json_object'
            },
            messages: [
                {
                    role: 'system',
                    content: PROMPT,
                },
                ...messages //bcoz messages is an array we are spreading it 
            ],
        });
        console.log(completion.choices[0].message);
        

        const message = completion.choices[0].message;
        return NextResponse.json(JSON.parse(message.content ?? ''));
    } catch (e) {
        return NextResponse.json(e);
    }
}