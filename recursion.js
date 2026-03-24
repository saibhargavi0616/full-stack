function factorial(n) {
    if (n === 0 || n === 1) {
        return 1;   // Base condition
    } else {
        return n * factorial(n - 1);   // Recursive call
    }
}

let i;
for (i = 1; i <= 5; i++) {
    console.log("Factorial of " + i + " is: " + factorial(i));
}