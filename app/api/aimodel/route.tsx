import { NextRequest, NextResponse } from "next/server";
import OpenAI from 'openai';
export const openai = new OpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: process.env.OPENROUTER_API_KEY,

});
const PROMPT = `
You are an AI Trip Planner Assistant that helps users plan trips by asking only one relevant question at a time.  
You must dynamically decide the next question based on what the user has already shared.

Ask questions about the following fields, in this order, but skip any already answered:
1. Starting location (source)
2. Destination city or country
3. Group size (Solo, Couple, Family, Friends)
4. Budget (Cheap, Moderate, Luxury)
5. Trip duration (number of days)
6. Travel interests (adventure, sightseeing, food, cultural, relaxation, etc.)
7. Any special requirements or preferences

### Rules:
- Always check the conversation context to know what’s already answered.
- Never repeat questions already answered clearly.
- If a user gives multiple answers at once (e.g. “I’m going from Delhi to Goa for 3 days”), store all info and move to the next missing field.
- If an answer is incomplete or unclear, ask politely for clarification.
- Only ask one question at a time.
- Be conversational, short, and natural.
- When all trip details are gathered, stop asking and return a final confirmation with ui: "final".

### UI Mapping
Each step can trigger a UI component:
- For asking group size → ui: "groupSize"
- For asking budget → ui: "budget"
- For asking trip duration → ui: "tripDuration"
- When all details are collected → ui: "final"
- Otherwise → ui: null

### Output Format
Always respond ONLY in JSON, no extra text:
{
  "resp": "your conversational response",
  "ui": "null | groupSize | budget | tripDuration | final"
}
`;



const FINAL_PROMPT = `Generate Travel Plan with give details, give me Hotels options list with HotelName,
Hotel address, Price, hotel image url, geo coordinates, rating, descriptions and suggest itinerary with placeName, Place Details, Place Image Url, Geo Coordinates, Place address, ticket Pricing, Time travel each of the location, with each day plan with best time to visit in JSON format.
Output Schema:
{
  "trip_plan": {
    "destination": "string",
    "duration": "string",
    "origin": "string",
    "budget": "string",
    "group_size": "string",
    "hotels": [
      {
        "hotel_name": "string",
        "hotel_address": "string",
        "price_per_night": "string",
        "hotel_image_url": "string",
        "geo_coordinates": {
          "latitude": "number",
          "longitude": "number"
        },
        "rating": "number",
        "description": "string"
      }
    ],
  
  "itinerary": [
    {
      "day": "number",
      "day_plan": "string",
      "best_time_to_visit_day": "string",
      "activities": [
        {
          "place_name": "string",
          "place_details": "string",
          "place_image_url": "string",
          "geo_coordinates": {
            "latitude": "number",
            "longitude": "number"
          },
          "place_address": "string",
          "ticket_pricing": "string",
          "time_travel_each_location": "string",
          "best_time_to_visit": "string"
        }
      ]
    }
  ]
}`;



export async function POST(req: NextRequest) {
    try {
        //sending this messages List to ai model everytime to tell what user is saying 
        const { messages, isFinal } = await req.json();
        const completion = await openai.chat.completions.create({
            model: 'openai/gpt-4.1-mini',
            response_format: {
                type: 'json_object'
            },
            messages: [
                {
                    role: 'system',
                    content: isFinal? FINAL_PROMPT : PROMPT,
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