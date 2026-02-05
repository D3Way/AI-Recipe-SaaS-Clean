import fetch from "node-fetch";

export async function getMistralRecipe(ingredients) {
    try {
        const response = await fetch(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
                    "Content-Type": "application/json",
                    "HTTP-Referer": "http://localhost:5173", // required
                    "X-Title": "AI Recipe SaaS"
                },
                body: JSON.stringify({
                    model: "mistralai/mistral-7b-instruct",
                    messages: [
                        {
                            role: "user",
                            content: `Create a recipe using: ${ingredients.join(", ")}`
                        }
                    ]
                })
            }
        );

        const data = await response.json();
        console.log("OpenRouter Mistral:", data);

        return data?.choices?.[0]?.message?.content || "No response from Mistral.";

    } catch (err) {
        console.error("Mistral error:", err);
        return "❌ Error calling Mistral";
    }
}
