const form = document.getElementById("transaction-form");
const desc = document.getElementById("desc");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const balanceEl = document.getElementById("balance");
const transactionList = document.getElementById("transaction-list");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateSummary() {
  let income = 0, expense = 0;
  transactions.forEach(t => {
    if (t.type === "income") income += t.amount;
    else expense += t.amount;
  });
  incomeEl.textContent = income;
  expenseEl.textContent = expense;
  balanceEl.textContent = income - expense;
}

function renderTransactions() {
  transactionList.innerHTML = "";
  transactions.forEach((t, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>${t.desc} - ₹${t.amount}</span>
      <span class="${t.type}">${t.type}</span>
      <button onclick="deleteTransaction(${index})">❌</button>
    `;
    transactionList.appendChild(li);
  });
  updateSummary();
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

form.addEventListener("submit", e => {
  e.preventDefault();
  const newTransaction = {
    desc: desc.value,
    amount: +amount.value,
    type: type.value
  };
  transactions.push(newTransaction);
  renderTransactions();
  form.reset();
});

function deleteTransaction(index) {
  transactions.splice(index, 1);
  renderTransactions();
}

// Initial load
renderTransactions();
