// app.js

import { add, subtract, multiply } from "./mathModule.js";
import { toUpperCase, toLowerCase } from "./stringModule.js";
import { findMax, reverseArray } from "./arrayModule.js";

console.log("Add:", add(5, 3));
console.log("Subtract:", subtract(10, 4));
console.log("Multiply:", multiply(4, 5));

console.log("Uppercase:", toUpperCase("hello"));
console.log("Lowercase:", toLowerCase("WORLD"));

console.log("Max:", findMax([1, 2, 3, 4, 5]));
console.log("Reversed:", reverseArray([1, 2, 3]));

const numbers = [4, 10, 6, 2];

const maxNumber = findMax(numbers);

const multipliedResult = multiply(maxNumber, 3);

const finalResult = toUpperCase(multipliedResult.toString());

console.log("Final Result:", finalResult);