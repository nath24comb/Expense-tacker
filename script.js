let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
let editId = null;

function addOrUpdateExpense() {
  let title = document.getElementById("title").value;
  let amount = document.getElementById("amount").value;
  let type = document.getElementById("type").value;

  if (title === "" || amount === "" || type === "") {
    alert("Please fill all fields");
    return;
  }

  if (editId) {
    expenses = expenses.map(exp => {
      if (exp.id === editId) {
        return { ...exp, title, amount: parseFloat(amount), type };
      }
      return exp;
    });
    editId = null;
  } else {
    let expense = {
      id: Date.now(),
      title,
      amount: parseFloat(amount),
      type
    };
    expenses.push(expense);
  }

  saveToLocalStorage();
  clearForm();
  renderExpenses();
}

function saveToLocalStorage() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function renderExpenses() {
  let list = document.getElementById("expenseList");
  list.innerHTML = "";

  let income = 0;
  let expense = 0;

  expenses.forEach(exp => {
    if (exp.type === "income") {
      income += exp.amount;
    } else {
      expense += exp.amount;
    }

    let li = document.createElement("li");
    li.className = "list-group-item d-flex justify-content-between align-items-center";

    li.innerHTML = `
      <div>
        <strong>${exp.title}</strong> 
        <br>
        <small class="${exp.type === 'income' ? 'text-success' : 'text-danger'}">
          ${exp.type.toUpperCase()} - $${exp.amount}
        </small>
      </div>

      <div>
        <button class="btn btn-warning btn-sm me-2" onclick="editExpense(${exp.id})">Edit</button>
        <button class="btn btn-danger btn-sm" onclick="deleteExpense(${exp.id})">Delete</button>
      </div>
    `;

    list.appendChild(li);
  });

  let balance = income - expense;

  document.getElementById("income").innerText = income;
  document.getElementById("expense").innerText = expense;
  document.getElementById("balance").innerText = balance;
}

function deleteExpense(id) {
  expenses = expenses.filter(exp => exp.id !== id);
  saveToLocalStorage();
  renderExpenses();
}

function editExpense(id) {
  let exp = expenses.find(e => e.id === id);

  document.getElementById("title").value = exp.title;
  document.getElementById("amount").value = exp.amount;
  document.getElementById("type").value = exp.type;

  editId = id;
}

function clearForm() {
  document.getElementById("title").value = "";
  document.getElementById("amount").value = "";
  document.getElementById("type").value = "";
}

renderExpenses();