// Read saved transactions from the browser.
export function loadTransactions() {
    let savedTransactions = localStorage.getItem("myTransactions");

    if (savedTransactions === null) {
        return [];
    }

    try {
        return JSON.parse(savedTransactions);
    } catch (error) {
        return [];
    }
}

// Save the latest transaction array in the browser.
export function saveTransactions(transactions) {
    localStorage.setItem("myTransactions", JSON.stringify(transactions));
}
