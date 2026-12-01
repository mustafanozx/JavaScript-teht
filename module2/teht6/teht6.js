function rollDice() {
    return Math.floor(Math.random() * 6) + 1;
}

let dice;

do {
    dice = rollDice();
    document.querySelector("#result").innerHTML += "<li>" + dice + "</li>";
} while (dice !== 6);