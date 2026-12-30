async function generateMealPlan() {
    // Grab the JSON from the generte meal plan endpoint
    const response  = await fetch(
        "http://127.0.0.1:8000/generate_meal_plan"
    );

    // Convert the JSON to JavaScript
    const data = await response.json();

    //display the results in console development browser
    console.log(data);
}