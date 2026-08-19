const form = document.querySelector("#transactionForm");

const titleInput = document.querySelector("#title");
const amountInput = document.querySelector("#amount");
const dateInput = document.querySelector("#date");
const timeInput = document.querySelector("#time");
const typeInput = document.querySelector("#type");

const transactionList =
    document.querySelector("#transactionList");

const totalIncome =
    document.querySelector("#totalIncome");

const totalExpense =
    document.querySelector("#totalExpense");

const balance =
    document.querySelector("#balance");


let transactions = [];


form.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = titleInput.value.trim();

    const amount = Number(amountInput.value);

    const date = dateInput.value;

    const time = timeInput.value;

    const type = typeInput.value;

    if (title === "") {
        alert("กรุณากรอกชื่อรายการ");
        return;
    }

    if (amount <= 0) {
        alert("จำนวนเงินต้องมากกว่า 0");
        return;
    }

    if (type === "") {
        alert("กรุณาเลือกประเภทรายการ");
        return;
    }

    const transaction = {

        id: Date.now(),

        title: title,

        amount: amount,

        date: date,

        time: time,

        type: type
    };

    transactions.push(transaction);

    renderTransactions();
    
    updateSummary();

    form.reset();

});

function renderTransactions() {

    transactionList.innerHTML = "";

    if (transactions.length === 0) {

        const message = document.createElement("li");

        message.textContent = "ยังไม่มีรายการ";

        transactionList.appendChild(message);

        return;
    }


    transactions.forEach(function(transaction) {

        const listItem = document.createElement("li");

        const text = document.createElement("span");

        let typeText = "";

        if (transaction.type === "income") {
            typeText = "รายรับ";
            text.className = "income";
        } else {
            typeText = "รายจ่าย";
            text.className = "expense";
        }

        text.textContent =
            `${transaction.title} - ${transaction.amount.toLocaleString()} บาท
            (${typeText})
            ${transaction.date} ${transaction.time}`;


        // สร้างปุ่มลบ
        const deleteButton =
            document.createElement("button");

        deleteButton.textContent = "ลบ";

        deleteButton.className = "delete-btn";


        // เมื่อกดปุ่มลบ
        deleteButton.addEventListener("click", function() {

            deleteTransaction(transaction.id);

        });


        listItem.appendChild(text);

        listItem.appendChild(deleteButton);


        transactionList.appendChild(listItem);

    });

}


function updateSummary() {


    const incomeTransactions =
        transactions.filter(function(transaction) {

            return transaction.type === "income";

        });


    const expenseTransactions =
        transactions.filter(function(transaction) {

            return transaction.type === "expense";

        });


    // รวมรายรับ
    const income =
        incomeTransactions.reduce(function(total, transaction) {

            return total + transaction.amount;

        }, 0);


    // รวมรายจ่าย
    const expense =
        expenseTransactions.reduce(function(total, transaction) {

            return total + transaction.amount;

        }, 0);


    // คำนวณยอดคงเหลือ
    const currentBalance = income - expense;


    // แสดงผล
    totalIncome.textContent =
        `${income.toLocaleString()} บาท`;

    totalExpense.textContent =
        `${expense.toLocaleString()} บาท`;

    balance.textContent =
        `${currentBalance.toLocaleString()} บาท`;

}


function deleteTransaction(id) {

    const confirmDelete =
        confirm("ต้องการลบรายการนี้หรือไม่?");


    if (!confirmDelete) {
        return;
    }


    transactions =
        transactions.filter(function(transaction) {

            return transaction.id !== id;

        });


    renderTransactions();

    // คำนวณยอดใหม่
    updateSummary();

}


renderTransactions();

updateSummary();