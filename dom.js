/*document.getElementById("heading1").innerHTML = "DOM IS AWESOME";

let p = document.getElementById("paragraph1");
p.innerHTML = "Yes, she is good.";*/

function addRow() {
    let table = document.getElementById("table1");
    let newRow = table.insertRow();

    let cell1 = newRow.insertCell(0);
    let cell2 = newRow.insertCell(1);
    let cell3 = newRow.insertCell(2);

    cell1.innerHTML = "4219";
    cell2.innerHTML = "Nishi";
    cell3.innerHTML = "A";
}

addRow();

console.log(document);
