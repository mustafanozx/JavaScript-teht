const form = document.querySelector("form");
const results = document.querySelector("#results");

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const query = document.querySelector("#query").value;
    const response = await fetch("https://api.tvmaze.com/search/shows?q=" + encodeURIComponent(query));
    const data = await response.json();

    results.innerHTML = "";

    for (const item of data) {
        const show = item.show;
        const image = show.image ? show.image.medium : "https://placehold.co/210x295?text=Not%20Found";

        results.innerHTML += `
            <article>
                <h2>${show.name}</h2>
                <a href="${show.url}" target="_blank">${show.url}</a>
                <img src="${image}" alt="${show.name}">
                <div>${show.summary || ""}</div>
            </article>
        `;
    }
});