const a = parseInt(prompt("Enter first number"));
const b = parseInt(prompt("Enter second number"));
const c = parseInt(prompt("Enter third number"));

const sum = a + b + c;
const product = a * b * c;
const average = sum / 3;

document.querySelector("#sum").textContent = "Sum: " + sum;
document.querySelector("#product").textContent = "Product: " + product;
document.querySelector("#average").textContent = "Average: " + average;