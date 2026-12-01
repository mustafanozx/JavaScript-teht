const candidates = [];
const count = parseInt(prompt("How many candidates?"));

for (let i = 0; i < count; i++) {
    const name = prompt("Name for candidate " + (i + 1));

    candidates.push({
        name: name,
        votes: 0
    });
}

const voters = parseInt(prompt("How many voters?"));

for (let i = 0; i < voters; i++) {
    const vote = prompt("Who do you vote for?");

    for (let j = 0; j < candidates.length; j++) {
        if (vote && vote === candidates[j].name) {
            candidates[j].votes++;
            break;
        }
    }
}

candidates.sort((a, b) => b.votes - a.votes);

console.log("The winner is " + candidates[0].name +
    " with " + candidates[0].votes + " votes.");

console.log("results:");

for (let i = 0; i < candidates.length; i++) {
    console.log(candidates[i].name + ": " +
        candidates[i].votes + " votes");
}