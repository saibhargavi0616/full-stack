// FOR LOOP: Print numbers from 1 to 5
console.log("For Loop:");
for (let i = 1; i <= 5; i++) {
    console.log(i);
}

// WHILE LOOP: Print numbers from 5 to 1
console.log("\nWhile Loop:");
let j = 5;
while (j >= 1) {
    console.log(j);
    j--;
}

// DO-WHILE LOOP: Print numbers from 1 to 5
console.log("\nDo-While Loop:");
let k = 1;
do {
    console.log(k);
    k++;
} while (k <= 5);

// NESTED WHILE LOOP: Print a pattern
console.log("\nNested While Loop Pattern:");
let rows = 4;
let m = 1;
while (m <= rows) {
    let n = 1;
    let rowStr = "";
    while (n <= m) {
        rowStr += "* ";
        n++;
    }
    console.log(rowStr);
    m++;
}