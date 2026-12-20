import { calculateTotals } from "./calculations.js";

// Update the three summary boxes.
export function updateSummary(transactions) {
    let totals = calculateTotals(transactions);

    document.getElementById("totalIncome").textContent = formatMoney(totals.totalIncome);
    document.getElementById("totalExpenses").textContent = formatMoney(totals.totalExpenses);
    document.getElementById("balance").textContent = formatMoney(totals.balance);
}

// Show all transactions in the table.
export function displayTransactions(transactions) {
    let transactionList = document.getElementById("transactionList");
    let emptyMessage = document.getElementById("emptyMessage");
    let transactionTable = document.getElementById("transactionTable");

    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        emptyMessage.style.display = "block";
        transactionTable.style.display = "none";
        return;
    }

    emptyMessage.style.display = "none";
    transactionTable.style.display = "table";

    transactions.forEach(function (transaction) {
        let row = document.createElement("tr");
        let amountClass = transaction.type === "income" ? "income-text" : "expense-text";
        let sign = transaction.type === "income" ? "+" : "-";
        let typeLabel = transaction.type === "income" ? "Income" : "Expense";

        row.innerHTML = `
            <td>${escapeHTML(transaction.date)}</td>
            <td>${escapeHTML(transaction.description)}</td>
            <td>${escapeHTML(transaction.category)}</td>
            <td>${typeLabel}</td>
            <td class="${amountClass}">${sign} ${formatMoney(transaction.amount)}</td>
            <td><button class="delete-button" data-id="${transaction.id}" type="button">Delete</button></td>
        `;

        transactionList.appendChild(row);
    });
}

// Format a number as Indian rupees.
function formatMoney(amount) {
    return "₹ " + Number(amount).toLocaleString("en-IN", {
        maximumFractionDigits: 2
    });
}

// Display user-entered text safely inside the table.
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
        let characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };
        return characters[character];
    });
}
