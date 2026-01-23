import axios from "axios";

const OPENROUTER_KEY = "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";

async function run() {
  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are a helpful assistant." },
          { role: "user", content: "Hello from OpenRouter!" }
        ]
      },
      {
        headers: {
          "Authorization": `Bearer ${OPENROUTER_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    console.log(response.data.choices[0].message.content);
  } catch (err) {
    console.error(err.response?.data || err.message);
  }
}

run();
