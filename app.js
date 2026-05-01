const express = require("express");
const app = express();

// Middleware (IMPORTANT for reading JSON body)
app.use(express.json());

// In-memory data (your database)
let recipes = [];

// -------------------- CREATE RECIPE --------------------
app.post("/recipes", (req, res) => {
  const recipe = req.body;

  // Basic validation
  if (!recipe.name) {
    return res.status(400).json({ error: "Name is required" });
  }

  recipes.push(recipe);
  res.send("Recipe with ingredients added");
});

// -------------------- GET ALL RECIPES --------------------
app.get("/recipes", (req, res) => {
  res.json(recipes);
});

// -------------------- GET SINGLE RECIPE --------------------
app.get("/recipes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const recipe = recipes.find(r => r.id === id);

  if (!recipe) {
    return res.status(404).send("Recipe not found");
  }

  res.json(recipe);
});

// -------------------- UPDATE RECIPE --------------------
app.put("/recipes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const recipe = recipes.find(r => r.id === id);

  if (!recipe) {
    return res.status(404).send("Recipe not found");
  }

  // Update fields
  recipe.name = req.body.name;
  recipe.description = req.body.description;
  recipe.instructions = req.body.instructions;
  recipe.ingredients = req.body.ingredients;

  res.send("Recipe updated successfully");
});

// -------------------- DELETE RECIPE --------------------
app.delete("/recipes/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = recipes.findIndex(r => r.id === id);

  if (index === -1) {
    return res.status(404).send("Recipe not found");
  }

  recipes.splice(index, 1);
  res.send("Recipe deleted successfully");
});

// -------------------- SERVER --------------------
app.listen(3000, () => {
  console.log("Server started on port 3000");
});