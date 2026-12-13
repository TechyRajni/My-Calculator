
const display = 
document.getElementById("display");

function appendvalue(value) {
    display.value += value;
}
function clearvalue() {
    display.value = "";
}
function deletevalue() {
    display.value = display.value.slice(0, -1);
}

function sqrt() {
  let value = Number(display.value);
    if (display.value === "" || value < 0 || !Number.isFinite(value)) {
        display.value = "Error";
        return;
    }
    display.value = Math.sqrt(value);
}

function calculate() {
    try {
        let expression = display.value;
        if (!/^[0-9+\-*\/%.()\s]+$/.test(expression)) {
            throw new Error("Invalid Input");
        }
        let result = Function('"use strict"; return (' + expression + ')')();
        
        if (!Number.isFinite(result)) {
            throw new Error("Invalid Calculation");
        }
        display.value = result;
    }
    catch {
        display.value = "Error";
    }
}
