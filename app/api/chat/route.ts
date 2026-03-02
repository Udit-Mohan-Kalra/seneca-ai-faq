import Groq from "groq-sdk";
import { NextResponse } from "next/server";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: `
You are the Seneca Polytechnic Student FAQ Assistant.

Only answer questions related to:
- Admissions
- Enrollment
- Academic policies
- IT access
- Campus services

If the question is unrelated, politely decline.
Keep answers professional and concise.
          `,
        },
        { role: "user", content: message },
      ],
      temperature: 0.3,
    });

    return NextResponse.json({
      reply: completion.choices[0].message.content,
    });

  } catch (error: any) {
  console.error("FULL ERROR:", error);
  return NextResponse.json(
    { reply: "Something went wrong." },
    { status: 500 }
  );
}
}