// Promise
// A Promise in JavaScript is an object that represents the eventual completion
//  (success) or failure of an asynchronous operation and its result.

//  Promise has 3 states

// 🟡 Pending → still working (neither fulfilled nor rejected)
// 🟢 Fulfilled → completed successfully
// 🔴 Rejected → failed

// Creating Promise
// const promise = new Promise(function (resolve, reject) {
//   setTimeout(() => {
//     console.log("Hey I'm async task!!");
//   });
// });
// console.log(promise);

// Consume Promise
// const promise = new Promise(function (resolve, reject) {
//   setTimeout(() => {
//     console.log("Hey I'm async task!!");
//     // resolve({name: "Shayla"});
//     reject()
//   }, 3000);
// });

// promise.then((res) => {
//   console.log("promise is resolved!!", res);
// });

// we can also do this
// promise.then((res) =>{
//     console.log("promise is resolved!!");
//     return res.name;
// })
// .then((data) => console.log(data))
// .catch(() =>{
//     console.log("something went wrong!!")
// });

// async await

async function fetchData() {
  try {
    const res = await fetch("https://jsonplaceholder.tyicode.com/posts/1");
  } catch (error) {
    //  console.log(res)
    const data = await res.json();
    console.log(data);
  }
}
fetchData();
