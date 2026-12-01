const dice = parseInt(prompt("How many dice?"));
const target = parseInt(prompt("Enter the desired sum"));
let count = 0;

for (let i = 0; i < 10000; i++) {
    let sum = 0;

    for (let j = 0; j < dice; j++) {
        sum += Math.floor(Math.random() * 6) + 1;
    }

    if (sum === target) {
        count++;
    }
}

const probability = count / 10000 * 100;

document.querySelector("#result").textContent =
    "Probability to get sum " + target + " with " + dice +
    " dice is " + probability.toFixed(2) + "%";