function alertName() {
    alert("Haseem");

    document.getElementById('codeOut').innerText = "alert(\"Haseem\");";
    document.getElementById('result').innerText = "Haseem";
}

function alertNumber() {
    alert("WMA-90905");

    document.getElementById('codeOut').innerText = "alert(\"WMA-90905\");";
    document.getElementById('result').innerText = "WMA-90905";
}

function printName() {
    let a = "Haseem";
    let b = "Haider";
    let fullName = a + " " + b;

    document.getElementById('codeOut').innerText = `let a = "Haseem"; \n let b = "Haider"; \n let fullName = a + " " + b;`;
    document.getElementById('result').innerText = fullName;
}

function camelCase() {
    document.getElementById('codeOut').innerText = `document.getElementById('result').innerText = "Haseem";`;
    document.getElementById('result').innerText = "Haseem";
}

function sum() {
    let num1 = 20;
    let num2 = 10;
    let total = num1 + num2;

    document.getElementById('codeOut').innerText = `let num1 = 20; \n let num2 = 10; \n let total = num1 + num2`;
    document.getElementById('result').innerText = total;
}

function subtract() {
    let num1 = 20;
    let num2 = 10;
    let total = num1 - num2;

    document.getElementById('codeOut').innerText = `let num1 = 20; \n let num2 = 10; \n let total = num1 - num2`;
    document.getElementById('result').innerText = total;
}

function multiply() {
    let num1 = 20;
    let num2 = 10;
    let total = num1 * num2;

    document.getElementById('codeOut').innerText = `let num1 = 20; \n let num2 = 10; \n let total = num1 * num2`;
    document.getElementById('result').innerText = total;
}

function divide() {
    let num1 = 20;
    let num2 = 10;
    let total = num1 / num2;

    document.getElementById('codeOut').innerText = `let num1 = 20; \n let num2 = 10; \n let total = num1 / num2`;
    document.getElementById('result').innerText = total;
}

function calculateSum() {
    document.getElementById('codeOut').innerText = `30 + 50 = 80; \n 10 + 20 = 30; \n 45 + 85 = 130`;
    document.getElementById('result').innerText = `80 \n 30 \n 130`;
}

function clearStatement() {
    document.getElementById('codeOut').innerText = ``;
}
function clearOutput() {
    document.getElementById('result').innerText = ``;
}