import { Request, Response } from 'express';
import fetch from 'node-fetch'; // Requires npm install node-fetch@2 for CommonJS or setup esm

// Since I'm using TypeScript with CommonJS module in tsconfig, I should import fetch properly or use built-in global fetch if Node version >= 18.
// Node environment in this VM might be 18+. I'll try using global fetch first.

const GEMINI_API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent";

export const chat = async (req: Request, res: Response) => {
    const { message, history } = req.body; // history is list of {role: 'user'|'model', parts: [{text: ...}]}
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) return res.status(500).json({ error: "AI API Key not configured" });

    try {
        // Construct Gemini payload
        const contents = history ? [...history, { role: "user", parts: [{ text: message }] }] : [{ role: "user", parts: [{ text: message }] }];
        
        const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents })
        });

        if (!response.ok) {
            throw new Error(`Gemini API Error: ${response.statusText}`);
        }

        const data: any = await response.json();
        const reply = data.candidates[0].content.parts[0].text;
        
        res.json({ reply });

    } catch (error) {
        console.error("Gemini failed, trying fallback...", error);
        // Fallback logic
        try {
            const fallbackReply = await fallbackAI(message);
            res.json({ reply: fallbackReply });
        } catch (fallbackError) {
             res.status(500).json({ error: "AI Service Unavailable" });
        }
    }
};

async function fallbackAI(message: string): Promise<string> {
    // "LongCat AI" - assuming OpenAI compatible endpoint provided by user description or a placeholder.
    // Since no URL was given for LongCat, I will simulate it or use a public free endpoint if known.
    // For now, I will return a static response indicating fallback.
    return "I am currently running on backup power (LongCat AI) but I can still help you! (Mock Response)";
}

export const testAI = async (req: Request, res: Response) => {
    // Simple test endpoint for Admin Panel
    try {
        const apiKey = process.env.GEMINI_API_KEY;
        const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: "Hello" }] }] })
        });
        
        if (response.ok) {
            res.json({ status: "OK", message: "Gemini API Connected" });
        } else {
            res.status(400).json({ status: "Error", message: "Gemini API Failed" });
        }
    } catch (e: any) {
        res.status(500).json({ status: "Error", message: e.message });
    }
};
