let result;

if (confirm("Should I calculate the square root?")) {
    const number = parseFloat(prompt("Enter a number"));

    if (number < 0) {
        result = "The square root of a negative number is not defined";
    } else {
        result = Math.sqrt(number);
    }
} else {
    result = "The square root is not calculated.";
}

document.querySelector("#result").textContent = result;