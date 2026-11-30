
// =====================================
// 1. SUM FUNCTION
// =====================================

function sum(n) {
    if (typeof n !== "number" || n % 1 !== 0) {
        return "The value passed is not a number";
    }

    let total = 0;

    for (let i = 0; i <= n; i++) {
        total += i;
    }

    return total;
}

// Tests
console.log("SUM TESTS:");
console.log(sum(5));       // 15
console.log(sum(10));      // 55
console.log(sum(0));       // 0
console.log(sum(5.5));     // The value passed is not a number
console.log(sum("hello")); // The value passed is not a number


// =====================================
// 2. FACTORIAL FUNCTION
// =====================================

function factorial(n) {
    if (typeof n !== "number" || n < 0 || n % 1 !== 0) {
        return "Please enter a valid non-negative integer";
    }

    let result = 1;

    for (let i = n; i >= 1; i--) {
        result *= i;
    }

    return result;
}

// Tests
console.log("\nFACTORIAL TESTS:");
console.log(factorial(4)); // 24
console.log(factorial(5)); // 120
console.log(factorial(0)); // 1


// =====================================
// 3. FUNKYMATH FUNCTION
// =====================================

function funkyMath(...args) {

    if (args.length === 2) {
        return args[1] - args[0];
    }

    else if (args.length === 3) {
        return args[0] + args[1] + args[2];
    }

    else if (args.length === 4) {
        return (args[0] + args[1]) / (args[2] + args[3]);
    }

    else {
        return "Please enter 2, 3 or 4 arguments";
    }
}

// Tests
console.log("\nFUNKYMATH TESTS:");
console.log(funkyMath(2, 8));       // 6
console.log(funkyMath(1, 2, 3));    // 6
console.log(funkyMath(8, 2, 3, 5)); // 1.25


// =====================================
// 4. REMOVE ODD NUMBERS FROM ARRAY
// =====================================

let numbers = [1, 2, 33, 45, 6, 44];

let oddNumbers = [];
let evenNumbers = [];

for (let i = 0; i < numbers.length; i++) {

    if (numbers[i] % 2 !== 0) {
        oddNumbers.push(numbers[i]);
    } else {
        evenNumbers.push(numbers[i]);
    }
}

// Arrange odd numbers from smallest to biggest
oddNumbers.sort((a, b) => a - b);

console.log("\nARRAY TESTS:");
console.log("Original array:", numbers);
console.log("Odd numbers:", oddNumbers);
console.log("Even numbers:", evenNumbers);


// =====================================
// 5. CREATE AN OBJECT CALLED ME
// =====================================

let me = {
    firstName: "John",
    lastName: "Smith",
    age: 25,
    favouriteColour: "Blue",
    dreamCar: "BMW"
};

console.log("\nMY OBJECT:");
console.log(me);


// =====================================
// 6. ADD FAVOURITE FOOD AND DELETE AGE
// =====================================

// Add a new property
me.favouriteFood = "Pizza";

// Delete the age property
delete me.age;

console.log("\nUPDATED OBJECT:");
console.log(me);
