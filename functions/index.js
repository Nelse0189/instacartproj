const { onRequest } = require("firebase-functions/v2/https");
const cors = require("cors")({ origin: "*" }); // Explicitly allow all origins for debugging
const { GoogleGenerativeAI } = require("@google/generative-ai");
const groceryItems = require("./grocery_items.json");

// Initialize the Gemini client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.createInstacartOrder = onRequest({ secrets: ["GEMINI_API_KEY"] }, (req, res) => {
  // Log all request methods to see preflight OPTIONS requests
  console.log(`Request received with method: ${req.method}`);
  
  cors(req, res, async () => {
    if (req.method === "OPTIONS") {
      // End preflight request successfully
      res.status(204).send("");
      return;
    }

    if (req.method !== "POST") {
      return res.status(405).send("Method Not Allowed");
    }

    const { naturalLanguageQuery, budgets } = req.body || {};
    if (!naturalLanguageQuery || typeof naturalLanguageQuery !== "string" || !naturalLanguageQuery.trim()) {
      return res.status(400).json({ error: "Missing 'naturalLanguageQuery' in request body" });
    }

    try {
      const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro-latest" });
      const availableItems = JSON.stringify(groceryItems, null, 2);

      const prompt = `
        You are an expert nutritionist and meal planner for Instacart.
        Your goal is to generate a healthy, budget-conscious, 7-day meal plan and a corresponding shopping list.

        INPUTS:
        1. User's specific requests: "${naturalLanguageQuery}"
        2. Daily caloric target: ${budgets.caloriesPerDay ?? "not specified"}
        3. Daily protein target (grams): ${budgets.proteinGramsPerDay ?? "not specified"}
        4. Weekly monetary budget (USD): ${budgets.monetaryPerWeek ?? "not specified"}
        5. Available grocery items (use ONLY these items):
           ${availableItems}

        TASK:
        Generate a JSON object with two keys: "weeklyMenu" and "shoppingList".
        
        For "weeklyMenu":
        - An array of 7 objects, one for each day ("day": "Monday", "Tuesday", ...).
        - Each day object must contain "breakfast", "lunch", and "dinner" keys.
        - Each meal key ("breakfast", "lunch", "dinner") must be an object containing:
          - "name": The name of the meal (string).
          - "calories": Estimated calories (number).
          - "macros": An object with "proteinGrams", "carbsGrams", and "fatsGrams" (all numbers).

        For "shoppingList":
        - An array of objects, where each object has "item" (string) and "quantity" (number or string).

        CONSTRAINTS:
        - The total cost of the shopping list must not exceed the weekly budget.
        - The daily meals should collectively meet the caloric and protein targets.
        - The plan must incorporate the user's specific requests.
        - Base all recommendations strictly on the provided list of available grocery items.
        - Ensure the output is a single, valid JSON object. Do not wrap it in markdown backticks.
      `;

      const result = await model.generateContent(prompt);
      const responseText = await result.response.text();
      
      const jsonResponse = JSON.parse(responseText);

      return res.status(200).json(jsonResponse);

    } catch (e) {
      console.error("Error processing request:", e);
      return res.status(500).json({ error: "Internal Server Error", details: e.message });
    }
  });
});
