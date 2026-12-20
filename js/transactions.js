// Create a transaction object and add it to the array.
export function addTransaction(transactions, description, amount, type, category, date) {
    let newTransaction = {
        id: Date.now(),
        description: description.trim(),
        amount: Number(amount),
        type: type,
        category: category,
        date: date
    };

    transactions.push(newTransaction);
    return transactions;
}

// Return a new array without the transaction that was deleted.
export function deleteTransaction(transactions, transactionId) {
    return transactions.filter(function (transaction) {
        return transaction.id !== transactionId;
    });
}
