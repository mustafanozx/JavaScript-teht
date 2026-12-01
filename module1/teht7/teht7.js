const rolls = parseInt(prompt("How many dice rolls?"));
let sum = 0;

for (let i = 0; i < rolls; i++) {
    const dice = Math.floor(Math.random() * 6) + 1;
    sum = sum + dice;
}

document.querySelector("#result").textContent = "Sum: " + sum;