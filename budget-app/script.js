const form            = document.querySelector("#transactionForm");
const titleInput      = document.querySelector("#title");
const amountInput     = document.querySelector("#amount");
const typeInput       = document.querySelector("#type");
const dateInput       = document.querySelector("#date");
const timeInput       = document.querySelector("#time");
const cancelBtn       = document.querySelector("#cancelBtn");
const formWarning     = document.querySelector("#formWarning");

const transactionList = document.querySelector("#transactionList");
const totalIncomeEl   = document.querySelector("#totalIncome");
const totalExpenseEl  = document.querySelector("#totalExpense");
const balanceEl       = document.querySelector("#balance");
const balanceBox      = document.querySelector("#balanceBox");

let transactions = [
  { id: 1, title: "เงินค่าขนม", amount: 1000, type: "income",  date: "2026-08-01", time: "08:00" },
  { id: 2, title: "ค่าอาหาร",   amount: 80,   type: "expense", date: "2026-08-01", time: "12:00" },
  { id: 3, title: "ค่าเดินทาง",  amount: 50,   type: "expense", date: "2026-08-01", time: "13:00" },
  { id: 4, title: "รายได้พิเศษ", amount: 300,  type: "income",  date: "2026-08-02", time: "09:30" },
  { id: 5, title: "ค่าอุปกรณ์เรียน", amount: 150, type: "expense", date: "2026-08-02", time: "15:00" }
];

let nextId = transactions.length
  ? Math.max(...transactions.map(t => t.id)) + 1
  : 1;

form.addEventListener("submit", function (event) {
  event.preventDefault(); 

  const title = titleInput.value.trim();
  const amount = Number(amountInput.value);
  const type = typeInput.value;
  const date = dateInput.value;
  const time = timeInput.value;

  formWarning.textContent = ""; 

  if (!title) {
    formWarning.textContent = "กรุณากรอกชื่อรายการ";
    return; 
  }
  if (title.length > 50) {
    formWarning.textContent = "ชื่อรายการยาวเกิน 50 ตัวอักษร";
    return;
  }
  if (isNaN(amount) || amount <= 0) {
    formWarning.textContent = "กรุณากรอกจำนวนเงินให้มากกว่า 0";
    return; 
  }

  const newTransaction = {
    id: nextId++,
    title: title,
    amount: amount,
    type: type,
    date: date,
    time: time
  };

  transactions.push(newTransaction);

  console.log("Form submitted", newTransaction);

  renderTransactions();
  updateSummary();

  form.reset();
  titleInput.focus();
});

cancelBtn.addEventListener("click", function () {
  form.reset();
  formWarning.textContent = "";
});


function renderTransactions() {
  transactionList.innerHTML = "";

  if (transactions.length === 0) {
    const emptyMsg = document.createElement("li");
    emptyMsg.className = "empty";
    emptyMsg.textContent = "ยังไม่มีรายการ";
    transactionList.appendChild(emptyMsg);
    return;
  }

  transactions.forEach(function (transaction) {
    const listItem = document.createElement("li");

    const info = document.createElement("div");
    info.className = "t-info";

    const titleEl = document.createElement("span");
    titleEl.className = "t-title";
    titleEl.textContent = transaction.title;

    const metaEl = document.createElement("span");
    metaEl.className = "t-meta";
    const typeLabel = transaction.type === "income" ? "รายรับ" : "รายจ่าย";
    metaEl.textContent = `${typeLabel} • ${transaction.date || "-"} ${transaction.time || ""}`;

    info.appendChild(titleEl);
    info.appendChild(metaEl);

    const amountEl = document.createElement("span");
    amountEl.className = "t-amount " + transaction.type;
    const sign = transaction.type === "income" ? "+" : "-";
    amountEl.textContent = `${sign}${transaction.amount.toLocaleString()} บาท`;

    const delBtn = document.createElement("button");
    delBtn.className = "del-btn";
    delBtn.type = "button";
    delBtn.textContent = "ลบ";
    delBtn.addEventListener("click", function () {
      deleteTransaction(transaction.id);
    });

    listItem.appendChild(info);
    listItem.appendChild(amountEl);
    listItem.appendChild(delBtn);

    transactionList.appendChild(listItem);
  });
}

function updateSummary() {
  const totalIncome = transactions
    .filter(t => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  totalIncomeEl.textContent = totalIncome.toLocaleString();
  totalExpenseEl.textContent = totalExpense.toLocaleString();
  balanceEl.textContent = balance.toLocaleString();

  balanceBox.classList.toggle("negative", balance < 0);
}

function deleteTransaction(id) {
  const target = transactions.find(t => t.id === id);
  const ok = confirm(`ต้องการลบรายการ "${target ? target.title : ""}" หรือไม่?`);
  if (!ok) return;

  transactions = transactions.filter(t => t.id !== id);
  renderTransactions();
  updateSummary();
}

renderTransactions();
updateSummary();