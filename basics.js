// Online Javascript Editor for free
// Write, Edit and Run your Javascript code using JS Online Compiler
let fistNum = 16;
console.log(fistNum + 1);
console.log("My fav num" + fistNum);
console.log("5" + "5");
console.log(5 + 5);

// conditional statements

let age = 30;

if (age <= 18) {
  console.log("You are an adult");
} else if (age >= 30) {
  console.log("You are a kid!!!!");
}

// loops - while

let count = 1;

while (count < 10) {
  console.log(count);
  count = count + 1;
}

// for loop

for (let c = 1; c <= 10; c++) {
  console.log("for loop " + c);
}

// functions
function greet() {
  console.log("Hii");
}

greet();

function addNum(n1, n2) {
  return n1 + n2;
}

let res = addNum(5, 6);
console.log(res);

// arrays

function greet() {
  console.log("Hii");
}

greet();

function addNum(n1, n2) {
  return n1 + n2;
}

let res = addNum(5, 6);
console.log(res);

// functions

let tech = ["HTML", "CSS", "JS"];
console.log(tech[1]);

tech.push("React");
console.log(tech);
tech.pop();
console.log(tech);

let users = ["may", "june"];
function signup(user) {
  users.push(user);
}

signup("july");
console.log(users);
