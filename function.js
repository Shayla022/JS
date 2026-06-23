// const cube = num => {
//   return num * num * num;
// }
// const cube = num => num * num * num;
// let res = cube (4)
// console.log(cube(4))

// function checkOddEven(num) {
//   if (num % 2 === 0) {
//     return "Even";
//   } else {
//     return "Odd";
//   }
// }

// const checkOddEven = (num) => (num % 2 === 0 ? "even" : "Odd");

// console.log(checkOddEven(10));
// console.log(checkOddEven(7));

// function sumarray(arr) {
//   sum = 0;

//   for (i = 0; i < arr.length; i++) {
//     sum += arr[i];
//   }
//   return sum;
// }

// numbers = [1, 2, 3, 4, 5];
// console.log(sumarray(numbers));

// const countVowels = (str) => {
//   count = 0;
//   for (ch of str) if ("aeiou".includes(ch)) count++;
//   return count;
// };

// console.log(countVowels("Vowels"));

// const reverseString = (str) => {
//   rev = "";
//   for (i = str.length - 1; i >= 0; i--) rev += str[i];
//   return rev;
// };

// console.log(reverseString("Shalu"));

// const findLargest = (arr) => {
//   max = arr[0];
//   for (i = 1; i < arr.length; i++) {
//     if (arr[i] > max) {
//       max = arr[i];
//     }
//   }
//   return max;
// };
// console.log(findLargest([3, 7, 2, 9]));

// const findsmallest = (arr) => {
//   smallest = arr[0];
//   for (i = 1; i < arr.length; i++) {
//     if (arr[i] < smallest) {
//       smallest = arr[i];
//     }
//   }
//   return smallest;
// };
// console.log(findsmallest([3, 4, 2, 10]));

// function findNegative(arr) {
//   for (i = 0; i < arr.length; i++) {
//     if (arr[i] < 0) {
//       return arr[i];
//     }
//   }
//   return Negative;
// }
// console.log(findNegative([2, -4, 6, 8]));

// const isPalindrome = (str) => {
//   for (i = 0; i < str.length; i++) {
//     if (str[i] !== str[str.length - 1 - i]) {
//       return false;
//     }
//   }
//   return true;
// };
// console.log(isPalindrome("level"));

// const factorial = (n) => {
//   let res = 1;
//   for (i = 1; i <= n; i++) res *= i;
//   return res;
// };
// console.log(factorial(5));

// function countValue(arr, val) {
//   let count = 0;
//   for (i = 0; i < arr.length; i++) {
//     if (arr[i] === val) count++;
//   }
//   return count;
// }
// console.log(countValue([1, 1, 2, 3, 4, 1], 1));

// function getEvenNumbers(n) {
//   let evens = [];
//   for (let i = 1; i <= n; i++) {
//     if (i % 2 == 0) evens.push(i);
//   }
//   return evens;
// }
// console.log(getEvenNumbers(15));

// function countNumbers(arr) {
//   let positive = 0;
//   let negative = 0;
//   let zero = 0;

//   for (let num of arr) {
//     if (num > 0) positive++;
//     else if (num < 0) negative++;
//     else zero++;
//   }

//   return { positive, negative, zero };
// }

// const numbers = [3, -1, 0, 5, -6, 0, 2];
// console.log(countNumbers(numbers));

// function removeDuplicates(arr) {
//   return [new Set(arr)];
// }
// let numbers = [1, 2, 3, 2, 4, 1, 5];
// console.log(removeDuplicates(numbers));

// function secondLargest (arr) {
//   let largest = arr[0];
//   let secondLargestNum = arr[0];

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > largest) {
//       secondLargestNum = largest;
//       largest = arr[i];
//     } else if (arr[i] > secondLargestNum) {
//       secondLargestNum = arr[i];
//     }
//   }
//   return secondLargestNum;
// };


// console.log(secondLargest([12, 35, 1, 10, 34,]));

// function countWords(str) {
//   var count = 0;
//   var words = str.trim().split(" ");
  // console.log(words.length)
  // for (var i = 0; i < str.split; i++) {
  //   if (words[i] !== " ") {
  //     count++;
  //   }
  // }

  // return words.length;
// }
// const text = "Hey I'am Shayla";
// console.log(countWords("Hey I'am Shayla"));



//   function findIndex(arr, element) {
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] === element) {
//       return i; 
//     }
//   } 
// }
// const arr = [10, 20, 30, 40, 50];
// const element = 30;

// const index = findIndex(arr, element);
// console.log(index);


//  array = [1, 2, 3, 2, 4, 1, 5];
// console.log(index(array));

// const arr = [10, 20, 30, 40, 50];
// const element = 30;

// const index = arr.indexOf(element);
// console.log(index); 


// function findCommonElements(arr1, arr2) {
//   return arr1.filter(number => arr2.includes(number));
// }

// const arr1 = [1, 2, 3, 4, 5];
// const arr2 = [3, 4, 6, 7];

// console.log(findCommonElements(arr1, arr2)); 







// iffi => immediate invoked function expression
// ()()

// (function() {
//     console.log("i m iffe 1 !!");
// })();

// (() => {
//     console.log("i m iffe 2 !!");
// })();

// (function () {
//     console.log("i m iffe 3 !!");
// })();

// callback function
// high order function

// function greet(username) {
//     console.log(`welcome ${username}`);
// }

// function highOrderFunc(params, callback) {
//     let i = 0;
//     while (i < 1000000000) i++;
//     callback(params);
// }

// highOrderFunc("Shayla", greet)
