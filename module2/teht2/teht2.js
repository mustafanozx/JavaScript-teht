const count = parseInt(prompt("How many participants?"));
const names = [];

for (let i = 0; i < count; i++) {
    names.push(prompt("Enter participant name"));
}

names.sort();

for (let i = 0; i < names.length; i++) {
    document.querySelector("#result").innerHTML += "<li>" + names[i] + "</li>";
}