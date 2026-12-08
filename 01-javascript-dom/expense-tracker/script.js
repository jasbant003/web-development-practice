localStorage.setItem("salary", 100000);
const salary = Number(localStorage.getItem("salary"));
document.getElementById("Balance").innerHTML = "$" + salary;
document.getElementById("Expense").innerHTML = "$" + 0;
document.getElementById("Income").innerHTML = "$" + salary;
let Expense = 0;
let Balance = salary;
let transactions = [];
localStorage.setItem("transactions", JSON.stringify(transactions));

function render(arr) {
    document.querySelector(".data").innerHTML = "";
    arr.forEach((transaction) => {
        const tbody = document.querySelector(".data");
        const tr = document.createElement("tr");
        tr.setAttribute("id", transaction.id);
        tr.innerHTML = `<td>${transaction.date}</td>
        <td>${transaction.des}</td>
        <td>${transaction.amnt}</td>
        <td><button id="${transaction.id}" onclick="delete(id)">delete</button></td>`

        tbody.appendChild(tr);
    })
}

function add(event) {
    event.preventDefault();
    const data = document.getElementById("description").value;
    const amount = Number(document.getElementById("amount").value);
    const date = document.getElementById("date").value;
    const transaction = {
        id: Date.now(),
        des: data,
        amnt: amount,
        date: date
    }

    transactions.push(transaction);
    localStorage.setItem("transactions", JSON.stringify(transactions));

    render(transactions);

    if (amount < 0) {
        Expense = Expense + (-amount);
        document.getElementById("Expense").innerHTML = "$" + Expense;
        Balance = Balance + amount;
        document.getElementById("Balance").innerHTML = "$" + Balance;
    }
    if (amount > 0) {
        Balance = Balance + amount;
        document.getElementById("Balance").innerHTML = "$" + Balance;
    }
}

const arr = JSON.parse(localStorage.getItem("transactions")) || [];
render(arr);