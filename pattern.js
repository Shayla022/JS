// *
// * *
// * * *
// * * * *
// * * * * *
// Right Triangl

// for (let i = 0; i <= 5; i++) {
//   let pattern = "";

//   for (let j = 0; j <= i; j++) {
//     pattern += " *";
//   }

//   console.log(pattern);
// }

// * * * * *
// * * * *
// * * *
// * *
// *
//  Reverse Right Trriangle

// for (let i = 5; i >= 0; i--) {
//   let pattern = "";

//   for (let j = 0; j <= i; j++) {
//     pattern += "* ";
//   }

//   console.log(pattern);
// }

//         *
//       * *
//     * * *
//   * * * *
// * * * * *

// let rows = 5

// for (let i = 1; i <= 5; i++) {
//   let pattern = "";

//   for (let s = 1; s <= 5 - i; s++) {
//     pattern += "  ";
//   }

//   for (let j = 1; j <= i; j++) {
//     pattern += "* ";
//   }

//   console.log(pattern);
// }

// * * * * *
//   * * * *
//     * * *
//       * *
//         *

// for (let i = 5; i > 0; i--) {
//   let pattern = "";

//   for (let s = 1; s <= 5 - i; s++) {
//     pattern += "  ";
//   }

//   for (let j = 0; j < i; j++) {
//     pattern += "* ";
//   }

//   console.log(pattern);
// }

// pramid
//        *
//      * * *
//    * * * * *
//  * * * * * * *
//* * * * * * * * *

// for (let i = 1; i <= 5; i++) {
//   let pattern = "";

//   for (let s = 1; s <= 5 - i; s++) {
//     pattern += "  ";
//   }

//   for (let j = 1; j <= 2* i - 1; j++) {
//     pattern += "* ";
//   }

//   console.log(pattern);
// }

//  Inverted pramid
//   * * * * * * * * *
//     * * * * * * *
//       * * * * *
//         * * *
//           *

// for (let i = 5; i >= 1; i--) {
//   let pattern = "";

//   for (let s = 1; s <= 5 - i; s++) {
//     pattern += "  ";
//   }

//   for (let j = 1; j <= 2* i - 1; j++) {
//     pattern += "* ";
//   }

//   console.log(pattern);
// }

// Diamond
//        *
//      * * *
//    * * * * *
//  * * * * * * *
//* * * * * * * * *
//  * * * * * * *
//    * * * * *
//      * * *
//        *

// let rows = 5;

// for (let i = 1; i <= rows; i++) {
//   let pattern = "";

//   for (let s = 1; s <= rows - i; s++) {
//     pattern += "  ";
//   }

//   for (let j = 1; j <= 2* i - 1; j++) {
//     pattern += "* ";
//   }

//   console.log(pattern);
// }

// for (let i = rows - 1; i >= 1; i--) {
//   let pattern = "";

//   for (let s = 1; s <= rows - i; s++) {
//     pattern += "  ";
//   }

//   for (let j = 1; j <= 2* i - 1; j++) {
//     pattern += "* ";
//   }

//   console.log(pattern);
// }

// function printdiamond(rows) {
// let rows = 5;
// let pattern = "";
// let m, n;

// for (let i = 1; i <= rows; i++) {
//   let pattern = "";

//   for (let s = 1; s <= rows - i; s++) {
//     pattern += "  ";
//   }

//   for (let j = 1; j <= 2 * i - 1; j++) {
//     pattern += "* ";
//   }

// console.log(pattern);

//     for (let i = rows; i >= 1; i--) {
//       let pattern = "";

//       for (let s = 1; s <= rows - i; s++) {
//         pattern += "  ";
//       }

//       for (let j = 1; j <= 2 * i - 1; j++) {
//         pattern += "* ";
//       }
//       console.log(pattern);
//     }
//   }
// }

// printdiamond(5);

// hollow sqaure
// * * * * *
// *       *
// *       *
// *       *
// * * * * *

// function hollowSquare(rows) {
//   for (let i = 1; i <= rows; i++) {
//     let row = "";
//     for (let j = 1; j <= rows; j++) {
//       if (i === 1 || i === rows || j === 1 || j === rows) {
//         row += "* ";
//       } else {
//         row += "  ";
//       }
//     }
//     console.log(row);
//   }
// }

// hollowSquare(5);


// * * * * *
// * *   * *
// *   *   *
// * *   * *
// * * * * *

// function hollowSquarediagnal(rows) {
//   for (let i = 1; i <= rows; i++) {
//     let row = "";
//     for (let j = 1; j <= rows; j++) {
//       if (i === 1 || i === rows || j === 1 || j === rows || i === j || j === rows - i + 1) {
//         row += "* ";
//       } else {
//         row += "  ";
//       }
//     }
//     console.log(row);
//   }
// }

// hollowSquarediagnal(5);


// 1
// 1 2
// 1 2 3
// 1 2 3 4
// 1 2 3 4 5

// function printNumber(rows) {
//   for (let i = 1; i <= rows; i++) {
//     let row = "";
//     for (let j = 1; j <= i; j++) {
//       row += j + " ";
//     }
//     console.log(row);
//   }
// }

// printNumber(5);


// 1
// 2 2
// 3 3 3
// 4 4 4 4
// 5 5 5 5

// function printNumber(rows) {
//   for (let i = 1; i <= rows; i++) {
//     let row = "";
//     for (let j = 1; j <= i; j++) {
//       row += i+ " ";
//     }
//     console.log(row);
//   }
// }

// printNumber(5);

function printNumber(rows) {
  for (let i = 1; i <= rows; i++) {
    let row = "";
      for (let j = 1; j <= i; j++) {
        row += rows+ " ";
      }
      console.log(row);
  }
}
printNumber(6);
