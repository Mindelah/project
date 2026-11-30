// =====================================
// 1. GET HTML ELEMENTS
// =====================================

const transactionForm = document.getElementById("transaction-form");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");

const totalBalance = document.getElementById("total-balance");
const totalIncome = document.getElementById("total-income");
const totalExpenses = document.getElementById("total-expenses");

const transactionList = document.getElementById("transaction-list");
const searchInput = document.getElementById("search");


// =====================================
// 2. STORE TRANSACTIONS
// =====================================

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];


// =====================================
// 3. ADD NEW TRANSACTION
// =====================================

transactionForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;

    if (!description || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid description and amount.");
        return;
    }

    const transaction = {
        id: Date.now(),
        description: description,
        amount: amount,
        type: type,
        category: category,
        date: new Date().toLocaleDateString()
    };

    transactions.push(transaction);

    saveTransactions();

    displayTransactions();

    updateDashboard();

    transactionForm.reset();

});


// =====================================
// 4. SAVE DATA IN LOCAL STORAGE
// =====================================

function saveTransactions() {

    localStorage.setItem("transactions", JSON.stringify(transactions));

}


// =====================================
// 5. UPDATE DASHBOARD
// =====================================

function updateDashboard() {

    let income = 0;
    let expenses = 0;

    transactions.forEach(function(transaction) {

        if (transaction.type === "income") {
            income += transaction.amount;
        }

        else if (transaction.type === "expense") {
            expenses += transaction.amount;
        }

    });

    const balance = income - expenses;

    totalBalance.textContent = `$${balance.toFixed(2)}`;

    totalIncome.textContent = `$${income.toFixed(2)}`;

    totalExpenses.textContent = `$${expenses.toFixed(2)}`;

}


// =====================================
// 6. DISPLAY TRANSACTIONS
// =====================================

function displayTransactions(searchTerm = "") {

    transactionList.replaceChildren();

    const filteredTransactions = transactions.filter(function(transaction) {

        return transaction.description
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

    });

    if (filteredTransactions.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.id = "empty-message";

        emptyMessage.textContent = transactions.length === 0
            ? "No transactions yet. Add your first transaction!"
            : "No matching transactions found.";

        transactionList.appendChild(emptyMessage);

        return;

    }

    filteredTransactions.forEach(function(transaction) {

        const item = document.createElement("div");

        item.className = "transaction-item";

        const details = document.createElement("div");

        const title = document.createElement("h3");

        title.textContent = transaction.description;

        const information = document.createElement("p");

        information.textContent =
            `${transaction.category} | ${transaction.date}`;

        details.append(title, information);

        const amount = document.createElement("strong");

        const sign = transaction.type === "income" ? "+" : "-";

        amount.textContent =
            `${sign}$${transaction.amount.toFixed(2)}`;

        amount.className = transaction.type;

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", function() {

            deleteTransaction(transaction.id);

        });

        item.append(details, amount, deleteButton);

        transactionList.appendChild(item);

    });

}


// =====================================
// 7. DELETE TRANSACTION
// =====================================

function deleteTransaction(id) {

    transactions = transactions.filter(function(transaction) {

        return transaction.id !== id;

    });

    saveTransactions();

    displayTransactions(searchInput.value);

    updateDashboard();

}


// =====================================
// 8. SEARCH TRANSACTIONS
// =====================================

searchInput.addEventListener("input", function() {

    displayTransactions(searchInput.value);

});


// =====================================
// 9. INITIALIZE APPLICATION
// =====================================

displayTransactions();

updateDashboard();