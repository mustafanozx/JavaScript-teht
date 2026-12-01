const dogs = [];

for (let i = 0; i < 6; i++) {
    dogs.push(prompt("Enter dog name"));
}

dogs.sort();
dogs.reverse();

for (let i = 0; i < dogs.length; i++) {
    document.querySelector("#result").innerHTML += "<li>" + dogs[i] + "</li>";
}