import fetch from "node-fetch";

export async function getClaudeRecipe(ingredients) {
    try {
        const response = await fetch("https://api.anthropic.com/v1/messages", {
            method: "POST",
            headers: {
                "x-api-key": process.env.CLAUDE_API_KEY,
                "anthropic-version": "2023-06-01",
                "content-type": "application/json"
            },
            body: JSON.stringify({
                model: "claude-haiku-4-5",
                max_tokens: 500,
                messages: [
                    { role: "user", content: `Create a recipe using: ${ingredients.join(", ")}` }
                ]
            })
        });

        const data = await response.json();
        console.log("Claude API response:", data); // Debugging

        // Safely check for completion or content
        if (data?.completion) return data.completion;
        if (data?.content?.[0]?.text) return data.content[0].text;

        return "Claude returned nothing.";

    } catch (err) {
        console.error("Error calling Claude API:", err);
        return "❌ Error calling Claude API";
    }
}
