// 1. SELECT ELEMENTS
const transactionForm = document.getElementById("transactionForm");
const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const transactionList = document.getElementById("transactionList");

const incomeDisplay = document.getElementById("income");
const expensesDisplay = document.getElementById("expenses");
const balanceDisplay = document.getElementById("balance");

// 2. LOAD TRANSACTIONS
let transactions = JSON.parse(
    localStorage.getItem("transactions")
) || [];

// 3. SAVE TRANSACTIONS
function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

// 4. ADD TRANSACTION
transactionForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;

    if (!description || !Number.isFinite(amount) || amount <= 0) {
        alert("Enter a valid description and amount.");
        return;
    }

    const transaction = {
        id: Date.now() + Math.random(),
        description,
        amount,
        type
    };

    transactions.push(transaction);

    saveTransactions();
    renderTransactions();

    transactionForm.reset();
});

// 5. RENDER TRANSACTIONS
function renderTransactions() {
    transactionList.innerHTML = "";

    transactions.forEach(transaction => {
        const li = document.createElement("li");

        li.classList.add(transaction.type);

        const details = document.createElement("span");
        details.textContent =
            `${transaction.description} - ${formatMoney(transaction.amount)}`;

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", () => {
            deleteTransaction(transaction.id);
        });

        li.append(details, deleteBtn);
        transactionList.appendChild(li);
    });

    calculateTotals();
}

// 6. CALCULATE TOTALS
function calculateTotals() {

    const income = transactions
        .filter(item => item.type === "income")
        .reduce((total, item) => total + item.amount, 0);

    const expenses = transactions
        .filter(item => item.type === "expense")
        .reduce((total, item) => total + item.amount, 0);

    const balance = income - expenses;

    incomeDisplay.textContent = formatMoney(income);
    expensesDisplay.textContent = formatMoney(expenses);
    balanceDisplay.textContent = formatMoney(balance);
}

// 7. FORMAT MONEY
function formatMoney(amount) {
    return "₦" + amount.toLocaleString("en-NG", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// 8. DELETE TRANSACTION
function deleteTransaction(id) {
    transactions = transactions.filter(
        transaction => transaction.id !== id
    );

    saveTransactions();
    renderTransactions();
}

// 9. INITIAL RENDER
renderTransactions();