import { Mistral } from "@mistralai/mistralai";

const client = new Mistral({
  apiKey: process.env.MISTRAL_API_KEY,
});

export async function POST(req) {
  try {
    const body = await req.json();

    const response = await client.chat.complete({
      model: "mistral-small-latest",

      messages: [
        {
          role: "user",
          content: body.message,
        },
      ],
    });

    return Response.json({
      success: true,
      message: response.choices[0].message.content,
    });

  } catch (error) {

    return Response.json({
      success: false,
      error: error.message,
    });

  }
}