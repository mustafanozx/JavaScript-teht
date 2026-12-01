function rollDice(sides) {
    return Math.floor(Math.random() * sides) + 1;
}

const sides = parseInt(prompt("How many sides?"));
let dice;

do {
    dice = rollDice(sides);
    document.querySelector("#result").innerHTML += "<li>" + dice + "</li>";
} while (dice !== sides);