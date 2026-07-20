/* create a function named addition and inside function body
 * create a two variable a, b with values 10, 20 and log a + b and call your function.

function addition() {
  let a = 10;
  let b = 20;
  console.log(a + b);
}
addition();


function addition(a, b) {
  console.log(a + b);
}
addition(10, 20);
addition(30, 40);
addition(50, 40);
-----------------------------------------------------------------------------------------------------------

Write a function named greetUser with name and messsage parameter and print greetings with name
Example: greetUser("Ravi", "Good Afternoon")
Output: Good Afternoon Ravi


function greetUser(name, message) {
  console.log(message + " " + name);
}
greetUser("Ravi", "Good Afternoon");


function additionOfTwoNumbers() {
  let a = 10;
  let b = 20;
  console.log(`The sum of ${a} and ${b} is ${a + b}.`);
}
additionOfTwoNumbers();
-----------------------------------------------------------------------------------------------------------

create a function named printDetails, takes three parameters
1. Name
2. City
3. Pincode
and print in below format:
Example: printDetails("Ravi", "Jammu", 100118)
Output: Hello my name is Ravi and I am from Jammu, my pincode is 100118.

function printDetails(name, city, pincode) {
  console.log(
    "Hello my name is " +
      name +
      " and I am from " +
      city +
      ", my pincode is " +
      pincode +
      ".",
  );
}
printDetails("Ravi", "Jammu", 100118);
-----------------------------------------------------------------------------------------------------------

create a function named getSumOfTwoNumbers which takes two parameters a, b and returns the sum of a and b.
expected o/p: getSumOfTwoNumbers(10, 30)   // 40


function getSumOfTwoNumbers(a, b) {
  return a + b;
}
console.log(getSumOfTwoNumbers(10, 30));
-----------------------------------------------------------------------------------------------------------

create a function named printGrades() which takes score as parameter
if score >= 90 and <= 100 log grade A
if score >= 89 and <= 70 log grade B
if score >= 69 and <= 40 log grade C
if score < 40 log gade F
if score exceed more than 100 or negative log invalid score


function printGrades(score) {
  if (score > 100 || score < 0) {
    console.log("invalid score");
  } else if (score >= 90) {
    console.log("grade A");
  } else if (score >= 70) {
    console.log("grade B");
  } else if (score >= 40) {
    console.log("grade C");
  } else if (score < 40) {
    console.log("grade F");
  }
}
printGrades(60);
printGrades(90);
-----------------------------------------------------------------------------------------------------------

let student = {
  studentName: "Harshdeep",
  age: 27,
  number: 9090909090,
};
console.log(student);

console.log(student["name"])

How to update value of specific key?
console.log(`Old Value: ${student.age}`);
student.age = 40;
console.log(`New Value: ${student.age}`);

How to add new key to existing object?
objectName.newKey = value

console.log(student);
student.roll_no = 101;
console.log(student);

How to remove key value pair from object? 
delete student.age;
console.log(student)

//Find students with age > 25 and print name of the student

let students = [
  { name: "Harshdeep", age: 24 },
  { name: "Khushi", age: 22 },
  { name: "Janvi", age: 30 },
  { name: "Eva", age: 26 }
];

console.log("Students with age > 25 (using loop):");
for (let i = 0; i < students.length; i++) {
  if (students[i].age > 25) {
    console.log(students[i].name);
  }
}


let students = [
  {name: "Rahul", age: 24},
  {name: "Raghu", age: 30},
  {name: "Ravi", age: 45},
]
students.forEach(function (student){
  console.log(student);
});


//filter even numbers and push to new array
let points = [15, 100, 43, 54, 2365, 463, 2412, 676];
let pointsResult = points.filter(function (point) {
  return point > 100;
});
console.log(pointsResult);


let products = [
  { name: "Laptop", category: "Electronics" },
  { name: "US POLO", category: "Clothes" },
  { name: "Mobile", category: "Electronics" },
  { name: "Gold", category: "Jewellery" },
  { name: "Earphones", category: "Electronics" },
];
//filter the product with category Electronics
let electronicsProducts = products.filter(function (product) {
  return product.category === "Electronics";
});
console.log(electronicsProducts);
*/
/* 
function add(a, b) {
  console.log(a + b);
}
const addition = add;
addition(10, 20);

const numbers = [5, 8, 10, 13, 22, 25];
*/
let products = [
  { name: "Laptop", category: "Electronics" },
  { name: "US POLO", category: "Clothes" },
  { name: "Mobile", category: "Electronics" },
  { name: "Gold", category: "Jewellery" },
  { name: "Earphones", category: "Electronics" },
];
//filter the product with category Electronics
let electronicsProducts = products.filter(function (product) {
  return product.category === "Electronics";
});
console.log(electronicsProducts);

