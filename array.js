// let arr = [];
// let myname = "Shayla";

// if(arr.length===0){
//     arr.push(myname);
//     console.log(arr);
// }else {
//     console.log("Array is not empty");
// }


let FizzBuzzObj = {};

for (let i=1; i<=100; i++){
    if (i % 3 === 0 && i % 5 === 0){
        FizzBuzzObj[i] = "FizzBuzz";
    } else if (i % 3 ===0){
        FizzBuzzObj[i] = "Fizz";
    } else if (i % 5 ===0){
        FizzBuzzObj[i] = "Buzz";
    } else {
        FizzBuzzObj[i] = i;
    }
}

console.log(FizzBuzzObj);