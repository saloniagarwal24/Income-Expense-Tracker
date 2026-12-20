import { validateTransaction } from "./validation.js";
import { addTransaction, deleteTransaction } from "./transactions.js";
import { loadTransactions, saveTransactions } from "./storage.js";
import { updateSummary, displayTransactions } from "./display.js";

// Load old transactions when the page opens.
let transactions = loadTransactions();

// Get the form and its input fields.
let transactionForm = document.getElementById("transactionForm");
let descriptionInput = document.getElementById("description");
let amountInput = document.getElementById("amount");
let typeInput = document.getElementById("type");
let categoryInput = document.getElementById("category");
let dateInput = document.getElementById("date");
let errorMessage = document.getElementById("errorMessage");
let transactionList = document.getElementById("transactionList");

// This function refreshes the table and summary boxes.
function refreshPage() {
    updateSummary(transactions);
    displayTransactions(transactions);
}

// Run when the Add Transaction form is submitted.
transactionForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let description = descriptionInput.value;
    let amount = amountInput.value;
    let type = typeInput.value;
    let category = categoryInput.value;
    let date = dateInput.value;

    let error = validateTransaction(description, amount, category, date);

    if (error !== "") {
        errorMessage.textContent = error;
        return;
    }

    errorMessage.textContent = "";

    transactions = addTransaction(
        transactions,
        description,
        amount,
        type,
        category,
        date
    );

    saveTransactions(transactions);
    refreshPage();
    transactionForm.reset();
});

// Handle Delete button clicks in the transaction table.
transactionList.addEventListener("click", function (event) {
    if (event.target.classList.contains("delete-button")) {
        let transactionId = Number(event.target.dataset.id);

        transactions = deleteTransaction(transactions, transactionId);
        saveTransactions(transactions);
        refreshPage();
    }
});

// Show saved transactions and correct totals when the page first loads.
refreshPage();
