const form = document.getElementById("expense-form");
const STORAGE_KEY = "expenses"; // the label on the drawer

function saveExpenses() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

function loadExpenses() {
  const saved = localStorage.getItem(STORAGE_KEY);
  // your code: if saved is empty, return []
  // otherwise, return the saved text as a real array
  if (saved === null) {
    return [];
  }
  return JSON.parse(saved);
}

let expenses = loadExpenses();
const filterSelect = document.getElementById("filter-category");
const list = document.getElementById("expense-list");

const totalElement = document.getElementById("total");

function updateTotal(items) {
  let total = 0; // the calculator starts at zero

  // your code: go through each expense and add its amount
  items.forEach(function (expense) {
    total += expense.amount;
    
  });
  total = total.toLocaleString();
  totalElement.textContent = total;
  
}


function renderExpenses() {
  list.innerHTML = ""; // wipe the whiteboard
  const selected = filterSelect.value;

  const visibleExpenses = expenses.filter(function (expense) {
    // your code: return true if this expense should be shown
    if (selected === "All" || expense.category === selected) {
        return true;
    }    
  });
  

  visibleExpenses.forEach(function (expense) {
    const item = document.createElement("li");
    item.textContent = `${expense.description} - ${expense.amount} - ${expense.category}`;
    list.appendChild(item);
    
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    item.appendChild(deleteButton);
    deleteButton.addEventListener("click", function () {
      expenses = expenses.filter(function (e) {
        return e.id !== expense.id;
      });
      saveExpenses();
      renderExpenses();
      
    });
    
  });
  updateTotal(visibleExpenses);
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const description = document.getElementById("description").value;  
  const amount = document.getElementById("amount").value;  
  const category = document.getElementById("category").value;  
  const amountValue = Number(amount);

  const expense = {
    description: description,
    amount: amountValue,
    category: category,
    id: Date.now() // unique identifier for each expense
  };

  expenses.push(expense);
  saveExpenses();
  renderExpenses();
  
  form.reset();
}); 

filterSelect.addEventListener("change", function () {
  renderExpenses();
});
renderExpenses();