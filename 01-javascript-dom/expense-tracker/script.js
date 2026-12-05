localStorage.setItem("salary", 100000);
const salary = Number(localStorage.getItem("salary"));
document.getElementById("Balance").innerHTML = "$" + salary;
document.getElementById("Expense").innerHTML = "$" + 0;
document.getElementById("Income").innerHTML = "$" + salary;
let Expense = 0;
let Balance = salary;
function add(event) {
    event.preventDefault();
    const data = document.getElementById("description").value;
    const amount = Number(document.getElementById("amount").value);
    const tbody = document.querySelector(".data");
    const row = tbody.insertRow(-1);
    const cell1 = row.insertCell(0);
    cell1.innerHTML = "hii";
    const cell2 = row.insertCell(1);
    cell2.innerHTML = data;
    const cell3 = row.insertCell(2);
    cell3.innerHTML = amount;
    const cell4 = row.insertCell(3);
    cell4.innerHTML = `<button>delete</button>`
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