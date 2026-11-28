
/* Factorial Calculator Using Recursion */

// Recursive function to calculate factorial
function factorial(n) {
    // Base case
    if (n === 0 || n === 1) {
        return 1;
    }

    // Recursive case
    return n * factorial(n - 1);
}

// Calculate factorial
function calculateFactorial() {
    const input = document.getElementById("numberInput");
    const result = document.getElementById("result");

    const number = Number(input.value);

    // Validate input
    if (
        input.value === "" ||
        !Number.isInteger(number) ||
        number < 0 ||
        number > 20
    ) {
        result.textContent = "Please enter a number between 0 and 20.";
        return;
    }

    // Calculate factorial
    const answer = factorial(number);

    // Display result
    result.textContent = "Result: " + answer;
}

// Reset calculator
function resetCalculator() {
    document.getElementById("numberInput").value = "";
    document.getElementById("result").textContent = "Result: ";
}
