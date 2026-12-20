// Check whether all form fields contain valid values.
export function validateTransaction(description, amount, category, date) {
    if (description.trim() === "") {
        return "Please enter a description.";
    }

    if (amount === "" || Number(amount) <= 0 || !Number.isFinite(Number(amount))) {
        return "Please enter an amount greater than zero.";
    }

    if (category === "") {
        return "Please select a category.";
    }

    if (date === "") {
        return "Please select a date.";
    }

    return "";
}
