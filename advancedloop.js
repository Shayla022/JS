// const array = [10, 20, 30, 40, 50];

// for(let i = 0; i < array.length; i++) {
//     console.log(array[i]);
// }

// for of loop

// for (const elem of array) {
//   console.log(elem);
// }

// const str = "Javascript";
// for(const char of str) {
//     console.log(char);
// }

// const object = {
//     id: 1,
//     name: "Shayla",
//     email: "Shayla@gmail.com",
// };

// for(const elem of Object.keys(object)) {
//     console.log(`${elem}: ${object[elem]}`);
// }

// for in loop

// for(const key in object) {
//     console.log(key);
// }

// for (const index in array) {
//     console.log(index)
// }

// for(const idx in str) {
//     console.log(str[idx]);
// }

// forEach loop
// Map, filter

const array = [10, 20, 30, 40, 50];

const forEachMethod = array.forEach((element, index, array) => {
    // console.log(element)
    // console.log(index)
    // console.log(array)
    // return element * 2;
});

// console.log("forEachMethod:", forEachMethod);

// const mapMethod = array.map((elem, idx, arr) => {
//     console.log(console.log(elem))
//     console.log(idx) 
//     console.log(arr)
//     return elem * 2;
// });
// console.log("mapMethod:", mapMethod);

// const res = array.map((elem) => elem * 2)
// console.log(res);

// const result = array.filter((elem, idx) => elem > 20)
// console.log(result)

const res = array.map((elem) => elem * 2).filter((elem) => elem > 50);
console.log(res);