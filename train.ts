// Task Q

function hasProperty(obj: object, property: string): boolean {
    return Object.keys(obj).includes(property);
}

console.log(hasProperty({ name: "BMW" }, "name")); // true
console.log(hasProperty({ name: "BMW" }, "age"));  // false



// Task P

// function objectToArray(obj: Record<string, number>): [string, number][] {
//     return Object.entries(obj);
// }

// console.log(objectToArray({ a: 10, b: 20 }));
// // Task O

// function sum([...a]) {
//     let b = a.reduce((acc, value) => {
//         if (typeof value === "number") {
//             return acc + value;
//         }
//         else {
//             return acc;
//         }

//     }, 0);
//     return b;
// }
// console.log(sum([2, 2, 7, "5", true]))


// Task N
// function palindromeCheck(word: String) {
//     return word === word.split("").reverse().join("");
// };
// console.log("arra:", palindromeCheck("arra"))
// console.log("bolta:", palindromeCheck("bolta"))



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