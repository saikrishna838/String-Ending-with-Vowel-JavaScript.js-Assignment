// String Ending with Vowel



// Given an array of vowels in the prefilled code and a string inputString as an input, write a JS program to check whether the
// inputString ends with a vowel.
// Quick Tip
//    You can use the string methods toUpperCase() and endsWith().
// Input
//    The input will be a single line containing a string inputString
// Output
//     The output should be a single line containing a boolean value



"use strict";

process.stdin.resume();
process.stdin.setEncoding("utf-8");

let inputString = "";
let currentLine = 0;

process.stdin.on("data", (inputStdin) => {
  inputString += inputStdin;
});

process.stdin.on("end", (_) => {
  inputString = inputString.trim().split("\n").map((str) => str.trim());
  main();
});

function readLine() {
  return inputString[currentLine++];
}

/* Please do not modify anything above this line */

function main() {
  const inputString = readLine();
  const vowels = ['A', 'E', 'I', 'O', 'U'];
  
  
  const lastChar = inputString.slice(-1).toUpperCase();
  const result = vowels.includes(lastChar);
  console.log(result);
  
  /* Write your code here */
}
