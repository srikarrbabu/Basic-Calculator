
const display = document.getElementById('display');

// Append numbers or operators to the display
function Options(input) {
    display.value += input;
}

// Clear the entire screen
function clearDisplay() {
    display.value = "";
}

// Delete the last character 
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate the result
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
        setTimeout(clearDisplay, 1500); 
    }
}

