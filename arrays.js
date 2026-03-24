let fruits = ["Apple", "Banana", "Mango", "Orange"];

console.log("Initial Fruits Array: " + fruits);

// Add a fruit at the end
fruits.push("Grapes");
console.log("After push('Grapes'): " + fruits);

// Add a fruit at the beginning
fruits.unshift("Pineapple");
console.log("After unshift('Pineapple'): " + fruits);

// Remove the last fruit
let removedEnd = fruits.pop();
console.log("After pop(): " + fruits + " (Removed: " + removedEnd + ")");

// Remove the first fruit
let removedStart = fruits.shift();
console.log("After shift(): " + fruits + " (Removed: " + removedStart + ")");

// Search for a fruit
let searchIndex = fruits.indexOf("Mango");
if (searchIndex !== -1) {
    console.log("Mango found at index: " + searchIndex);
} else {
    console.log("Mango not found");
}

// Display all fruits using for loop
console.log("Fruits in the array:");
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// Display all fruits using forEach
console.log("Fruits using forEach:");
fruits.forEach(function(fruit) {
    console.log(fruit);
});