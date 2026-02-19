import React from "react"
import IngredientsList from "./IngredientsList.jsx"
import ClaudeRecipe from "./ClaudeRecipe.jsx"
//import { getRecipeFromChefClaude, getRecipeFromMistral } from "../../backend/ai-placeholder" // use your backend endpoint

export default function Main() {
    const [ingredients, setIngredients] = React.useState([])
    const [recipe, setRecipe] = React.useState("")
    const [loading, setLoading] = React.useState(false)
    const [model, setModel] = React.useState("claude")
    const recipeSection = React.useRef(null)
    
    React.useEffect(() => {
        if (recipe !== "" && recipeSection.current !== null) {
            recipeSection.current.scrollIntoView({behavior: "smooth"})
        }
    }, [recipe])


    function addIngredient(e) {
        e.preventDefault()
        const newIngredient = e.target.ingredient.value
        if (!newIngredient) return
        setIngredients(prev => [...prev, newIngredient])
        e.target.reset()
    }

    async function getRecipe() {
    setLoading(true);
    setRecipe("");
    try {
        const res = await fetch("http://localhost:5000/api/recipe", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ ingredients, model }) // send ingredients & model
        });
        const data = await res.json();
        setRecipe(data.recipe);
    } catch (err) {
        console.error(err);
        setRecipe("❌ Something went wrong");
    } finally {
        setLoading(false);
    }
}


    return (
        <main>
            <form onSubmit={addIngredient} className="add-ingredient-form">
                <input type="text" name="ingredient" placeholder="e.g. oregano" />
                <button>Add ingredient</button>
            </form>

            <fieldset className="model-selector">
                <legend>Choose AI Chef</legend>
                <label>
                    <input
                        type="radio"
                        value="claude"
                        checked={model === "claude"}
                        onChange={() => setModel("claude")}
                    /> Claude
                </label>
                <label>
                    <input
                        type="radio"
                        value="mistral"
                        checked={model === "mistral"}
                        onChange={() => setModel("mistral")}
                    /> Mistral
                </label>
            </fieldset>

            {ingredients.length > 0 &&
                <IngredientsList ref={recipeSection} ingredients={ingredients} getRecipe={getRecipe} loading={loading} />
            }

            {loading && <p>AI is cooking… 🔥</p>}

            {recipe && <ClaudeRecipe recipe={recipe} model={model} />}
        </main>
    )
}
