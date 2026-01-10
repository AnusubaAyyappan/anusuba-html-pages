const expenseForm = document.getElementById("expenseForm");
const expenseList = document.getElementById("expenseList");
const message = document.getElementById("message");

expenseForm.addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent form from submitting

    // Get input values
    const name = document.getElementById("expenseName").value.trim();
    const amount = document.getElementById("amount").value.trim();
    const category = document.getElementById("category").value.trim();

    // Validate input
    if (name === "" || amount === "" || category === "") {
        message.textContent = "Please fill in all fields!";
        message.className = "error";
        return;
    }

    // Create expense object
    const expense = {
        name: name,
        amount: parseFloat(amount).toFixed(2),
        category: category
    };

    // Display expense on page
    const expenseItem = document.createElement("div");
    expenseItem.classList.add("expense-item");
    expenseItem.textContent = `${expense.name} - $${expense.amount} [${expense.category}]`;
    expenseList.appendChild(expenseItem);

    // Show success message
    message.textContent = "Expense added successfully!";
    message.className = "success";

    // Clear input fields
    expenseForm.reset();
});
