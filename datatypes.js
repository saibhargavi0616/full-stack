// JavaScript Program to Demonstrate Data Types

// 1. Number
let age = 25;
let price = 99.99;

// 2. String
let name = "John Doe";

// 3. Boolean
let isStudent = true;

// 4. Undefined
let x;
console.log("Undefined value:", x);

// 5. Null
let y = null;
console.log("Null value:", y);

// 6. BigInt
let bigNumber = 1234567890123456789012345678901234567890n;

// 7. Symbol
let uniqueId = Symbol("id");

// 8. Object
let person = {
    name: "Alice",
    age: 30,
    isEmployed: true
};

// 9. Array (Special type of Object)
let colors = ["Red", "Green", "Blue"];

// 10. Function (Also an Object type)
function greet() {
    return "Hello, World!";
}

// Displaying all values and their types
console.log("age:", age, "Type:", typeof age);
console.log("price:", price, "Type:", typeof price);
console.log("name:", name, "Type:", typeof name);
console.log("isStudent:", isStudent, "Type:", typeof isStudent);
console.log("bigNumber:", bigNumber, "Type:", typeof bigNumber);
console.log("uniqueId:", uniqueId, "Type:", typeof uniqueId);
console.log("person:", person, "Type:", typeof person);
console.log("colors:", colors, "Type:", typeof colors);
console.log("greet function:", greet(), "Type:", typeof greet);
