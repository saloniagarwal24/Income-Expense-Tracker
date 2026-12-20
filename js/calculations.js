// Calculate total income, total expenses and remaining balance.
export function calculateTotals(transactions) {
    let totalIncome = 0;
    let totalExpenses = 0;

    transactions.forEach(function (transaction) {
        if (transaction.type === "income") {
            totalIncome = totalIncome + transaction.amount;
        } else {
            totalExpenses = totalExpenses + transaction.amount;
        }
    });

    let balance = totalIncome - totalExpenses;

    return {
        totalIncome: totalIncome,
        totalExpenses: totalExpenses,
        balance: balance
    };
}
