const form = document.querySelector("#source");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    const first = document.querySelector('[name="firstname"]').value;
    const last = document.querySelector('[name="lastname"]').value;

    document.querySelector("#target").textContent =
        "Your name is " + first + " " + last;
});