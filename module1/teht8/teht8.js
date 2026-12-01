const start = parseInt(prompt("Enter start year"));
const end = parseInt(prompt("Enter end year"));

for (let year = start; year <= end; year++) {
    if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
        document.querySelector("#result").innerHTML += "<li>" + year + "</li>";
    }
}