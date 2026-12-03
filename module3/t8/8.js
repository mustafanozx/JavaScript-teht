document.querySelector("#start").addEventListener("click", function () {
    const a = Number(document.querySelector("#num1").value);
    const b = Number(document.querySelector("#num2").value);
    const operation = document.querySelector("#operation").value;
    let result;

    if (operation === "add") {
        result = a + b;
    } else if (operation === "sub") {
        result = a - b;
    } else if (operation === "multi") {
        result = a * b;
    } else if (operation === "div") {
        result = a / b;
    }

    document.querySelector("#result").textContent = result;
});