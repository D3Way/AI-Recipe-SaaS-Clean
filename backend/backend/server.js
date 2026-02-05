import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import recipeRoute from "./routes/recipe.js"

dotenv.config()

const app = express()
app.use(cors())
app.use(express.json())
app.use("/api/recipe", recipeRoute)

app.listen(process.env.PORT, () =>
    console.log(`Backend running on port ${process.env.PORT}`)
)
