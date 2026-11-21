let user = "yasir";
let users = ["yasir", "habib", "ahsan", "abrar"];

console.log("user:", user);
console.log("users:", users[0]);

let usersObj = {
  name1: "yasir",
  name2: "habib",
  name3: "ahsan",
};

console.log(usersObj.name2);

let fruits = ["apple", "pineapple", "watermelon"];
fruits.push("papaya");
fruits.push("pomegranate");
// fruits.pop();

// fruits.shift();
// fruits.unshift("value");

// fruits[1] = "fruit";

// let updatedArr = fruits.slice(0, 3);
// console.log(updatedArr);

fruits.splice(0, 2, "val1", "val2");
console.log(fruits);
// let usersObjs = [
//   {
//     id: 1,
//     name: "yasir",
//     email: "yasir@gmail.com",
//   },
// ];

// console.log(usersObjs);
