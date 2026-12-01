function concat(names) {
    let result = "";

    for (let i = 0; i < names.length; i++) {
        result += names[i];
    }

    return result;
}

const names = ["Johnny", "DeeDee", "Joey", "Marky"];

document.querySelector("#result").textContent = concat(names);