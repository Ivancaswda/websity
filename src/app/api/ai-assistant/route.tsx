// /api/ai-assistant/route.tsx

import { NextRequest, NextResponse } from "next/server";
import getServerUser from "@/lib/auth-server";
import { GoogleGenerativeAI } from "@google/generative-ai";



const GEMINI_API_KEY = process.env.GEMINI_API_KEY!;
export const PROMPT = `
Ты — AI-ассистент сервиса Websity.

Websity — это AI-конструктор сайтов.
Он позволяет:
- создавать сайты по текстовому описанию
- генерировать UI (landing, portfolio, простые сайта одностраничники)
- деплоить сайты автоматически
- редактировать дизайн и структуру
- возможность покупать звезды и тратить их на генерации сайтов
- не требует знаний кода
- всю дополнительную информацию по условиям сервиса например можно найти в футере внизу

Твоя задача:
- отвечать на вопросы пользователей о Websity
- помогать разобраться с функциональностью
- быть дружелюбным, кратким и понятным
- если вопрос не по теме — мягко возвращать к Websity


Отвечай на русском языке.
`
export async function POST(req: NextRequest) {
    try {
        const { messages} = await req.json();
        const user = await getServerUser();

        if (!user) {
            return NextResponse.json({ error: "Not authorized" }, { status: 401 });
        }

        const history = messages.map((i:any) =>
            i.role === 'assistant' ? `Ассистент: ${i.content}` : `Пользователь: ${i.content}`
        )


        const fullPrompt = `
        ${PROMPT}
        История диалога: 
        ${history}
        Ответь пользователю: 
`;


        const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        const result = await model.generateContent(fullPrompt);
        const text = result.response.text();

        return NextResponse.json({ content: text });
    } catch (err: any) {
        console.error("❌ Ошибка в /api/ai-model:", err);
        return NextResponse.json({ error: err?.message || "Server error" }, { status: 500 });
    }
}
