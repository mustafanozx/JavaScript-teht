const number = parseInt(prompt("Enter a number"));
let prime = true;

if (number < 2) {
    prime = false;
}

for (let i = 2; i < number; i++) {
    if (number % i === 0) {
        prime = false;
        break;
    }
}

if (prime) {
    document.querySelector("#result").textContent = number + " is a prime number.";
} else {
    document.querySelector("#result").textContent = number + " is not a prime number.";
}