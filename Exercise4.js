const prompt = require("prompt-sync")();


let arr = []
function removeEven(arr) {
  return arr.filter(num => num % 2 !== 0);
}

let numbers = [];

const result = removeEven(numbers);
console.log(result)

function removeDuplicates(arr) {
  return [...new Set(arr)];
}

function containsNumber(arr, num) {
  return arr.includes(num);
}
