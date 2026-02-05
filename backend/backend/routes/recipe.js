import express from "express";
import { getClaudeRecipe } from "../ai/claude.js";
import { getMistralRecipe } from "../ai/mistral.js";

const router = express.Router();

router.post("/", async (req, res) => {
    const { ingredients, model } = req.body;

    // 🛑 Validation
    if (!ingredients || ingredients.length === 0) {
        return res.json({ recipe: "❌ Please add ingredients first." });
    }

    try {
        let recipe;

        if (model === "mistral") {
            try {
                recipe = await getMistralRecipe(ingredients);
            } catch (err) {
                console.warn("Mistral failed → fallback to Claude");
                recipe = await getClaudeRecipe(ingredients);
            }
        } else {
            recipe = await getClaudeRecipe(ingredients);
        }

        res.json({ recipe });

    } catch (err) {
        console.error("All AI providers failed:", err);

        // 🔥 FINAL SAFETY NET
        res.json({
            recipe: `
🍝 Demo Recipe

Ingredients:
${ingredients.join(", ")}

Steps:
1. Combine ingredients
2. Cook gently
3. Serve hot

⚠️ AI temporarily unavailable
`
        });
    }
});

export default router;
