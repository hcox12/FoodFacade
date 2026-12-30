async function generateMealPlan() {
    // Grab the JSON from the generte meal plan endpoint
    const response  = await fetch(
        "http://127.0.0.1:8000/generate_meal_plan"
    );

    // Convert the JSON to JavaScript
    const data = await response.json();

    // display the meals in the table on the website
    displayMealPlan(data);
}

document.getElementById("generate-button")
    .addEventListener("click", generateMealPlan)

function displayMealPlan(mealPlan) {
    // Get the current table
    const tableBody = document.getElementById("meal-plan-table-body");

    /* Clear the meal elements currently in the table
    Note: this may need to change as the functionality improves */
    for (let day of tableBody.rows){
        day.cells[1].textContent = "";
        day.cells[2].textContent = "";
        day.cells[3].textContent = "";

    }

    const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
    const meal_slots = ["Breakfast", "Lunch", "Dinner"];

    // Assign the appropriate meal to each (day, slot)
    mealPlan.forEach(event => {     
        /* here each `event` one of the {
            day:
            meal_slot:
            item:
            } blocks returned from generateMealPlan 
        */
        const rowIndex = days.indexOf(event.day);
        const cellIndex = meal_slots.indexOf(event.meal_slot);

        tableBody.rows[rowIndex].cells[cellIndex + 1].textContent = event.item;
        }
    );
}