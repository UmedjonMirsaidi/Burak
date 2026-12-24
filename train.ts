// Array ichidagi har bir raqam uchun raqamning o'zi va uning kvadratidan tashkil topgan object hosil qilib qaytarsin.

// Masalan: getSquareNumbers([1, 2, 3]) return [{number: 1, square: 1}, ...]

// TASK M

function getSquareNumbers(num: number[]) {
    return num.map((number) => {
        return {
            number: number,
            square: number ** 2
        }
    });
}
console.log(getSquareNumbers([1, 3, 6]))

//TASK L

// function reverseSentence(sentence: string): string {
//     return sentence
//         .split(" ")
//         .map(word => word.split("").reverse().join(""))
//         .join(" ");
// }

// console.log(reverseSentence("we like coding!"));