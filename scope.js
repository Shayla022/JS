// Find the object having higher salary
// function getHighestSalaryEmployee(employee) {
//   let highestSalaryEmployee = employee[0];

//   for (let i = 1; i < employee.length; i++) {
//     if (employee[i].salary > highestSalaryEmployee.salary) {
//       highestSalaryEmployee = employee[i];
//     }
//   }

//   return highestSalaryEmployee;
// }

// const employee = [
//   { name: "Kajal", salary: 30000 },
//   { name: "Alisha", salary: 40000 },
//   { name: "Shayla", salary: 50000 },
// ];

// console.log(getHighestSalaryEmployee(employee));


// check whether array is sorted or not
const arr = [1, 2, 3, 4, 5];

const isSorted = arr.every((value, index, array) => {
  return index === 0 || array[index - 1] <= value;
});

console.log(isSorted);