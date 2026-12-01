const numbers = [];
let number = Number(prompt("Enter a number"));

while (number !== 0) {
    numbers.push(number);
    number = Number(prompt("Enter a number"));
}

numbers.sort((a, b) => b - a);

console.log(numbers);