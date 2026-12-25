// Task N
function palindromeCheck(word: String) {
    return word === word.split("").reverse().join("");
};
console.log("arra:", palindromeCheck("arra"))
console.log("bolta:", palindromeCheck("bolta"))



// TASK M

// function getSquareNumbers(num: number[]) {
//     return num.map((number) => {
//         return {
//             number: number,
//             square: number ** 2
//         }
//     });
// }
// console.log(getSquareNumbers([1, 3, 6]))

//TASK L

// function reverseSentence(sentence: string): string {
//     return sentence
//         .split(" ")
//         .map(word => word.split("").reverse().join(""))
//         .join(" ");
// }

// console.log(reverseSentence("we like coding!"));