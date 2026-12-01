function even(numbers) {
    const result = [];

    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] % 2 === 0) {
            result.push(numbers[i]);
        }
    }

    return result;
}

const numbers = [2, 7, 4, 9, 6];
const evenNumbers = even(numbers);

console.log(numbers);
console.log(evenNumbers);