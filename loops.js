// let str = "Shayla";

// for(i=0; i<str.length; i++){
//     console.log(str[i]);
// }

// let i=20;

// for (i=1; i<=20; i++){
//     if (i % 5==0){
//         console.log(i);
//     }
// }

// let n = 5;
// let factorial = 1;

// for (i = 1; i <= n; i++) {
//   factorial *= i;
// }
// console.log(factorial);

// let i;

// for (i = 1; i <= 10; i++) {
//   if (i % 3 === 0) {
//     continue;
//   }
//   console.log(i);
// }

// let i;

// for (i = 1; i < 100; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log("FizzBuzz");
//   } else if (i % 3 === 0) {
//     console.log("Fizz");
//   } else if (i % 5 === 0);
//   {
//     console.log("Buzz");
//   }
//   console.log(i);
// }

// let squares = [];

// for (i = 1; i <= 10; i++) {
//   squares.push(i * i);
// }
// console.log(squares);

// let str = "Hello";
// let reversed = "";

// for (i = str.length - 1; i >= 0; i--) {
//   reversed = reversed + str[i];
// }
// console.log(reversed);

// let num = 7;

// for (i = 1; i <= 10; i++) {
//   console.log(num * i);
// }

// let even = 0;

// for(i = 1; i <= 50; i++){
//    if(i % 2 === 0){
//      even +=i;
//    }
// }
// console.log(even);

// let odd = 0;

// for (i = 1; i <= 50; i++) {
//   if (i % 2 !== 0) {
//     odd += i;
//   }
// }
// console.log(odd);

// let oddnum = [];

// for (i = 0; i <= 10; i++) {
//     oddnum.push(2 * i * 1);
// }
// console.log(oddnum);

// let Numbers = [2, 4, 6, 8, 10];
// let max = Numbers[0];

// for (i = 1; i < Numbers.length; i++) {
//   if (Numbers[i] > max) {
//     max = Numbers[i];
//   }
// }
// console.log(max);

// let Numbers = [2, 4, 6, 8, 10];
// let mini = Numbers[0];

// for(i=1; i > Numbers.length; i--){
//     if(Numbers[i] < mini){
//         mini = Numbers[i];
//     }
// }
// console.log(mini);

// let str = "madam";
// let rev = "";

// for (i = str.length - 1; i >= 0; i--) {
//   rev += str[i];
// }

// console.log(rev);

// if (str === rev) {
//   console.log("palindrome");
// } else {
//   console.log("Not palindrome");
// }

// let number = [2, 9, -10, 20, -6, 19];
// let sum = 0;

// for (i = 0; i < number.length; i++) {
//   if (number[i] > 0) {
//     sum += number[i];
//   }
// }

// console.log(sum);


const object = {
    id: 1,
    name: "Shayla",
    email: "Shayla@gmail.com",

};

for (const key of Object.keys(object)) {
    console.log(key)
    console.log(Object.entries(object))
    // console.log(entries)
    
}
