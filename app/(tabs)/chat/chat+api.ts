
import { GoogleGenAI } from "@google/genai";


export async function POST(request: Request) {
    const {messages} = await request.json();
    const ai = new GoogleGenAI({apiKey: process.env.G_KEY});
    try {
            const aiResponse = await ai.models.generateContent({
            model:'gemini-2.0-flash',
            contents: messages,
            config: {
                systemInstruction: 'Always give answers as short as possible.'
                //'Always give answers in very humorous style. Use emotional icon where needed.'
            }});
            if (aiResponse.text) {
                console.log(aiResponse.text);
                return Response.json({modelText: aiResponse.text});   
            } else 
                console.log("No AI response.");
    } catch (error) {
        console.error("API Error:", error);
        return new Response("Internal Server Error", { status: 500 });
    }
    
}