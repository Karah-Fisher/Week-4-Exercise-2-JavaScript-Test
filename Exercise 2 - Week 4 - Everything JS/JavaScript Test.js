/* TODO: Create a function called sum. The function will take in a parameter and  calculate all the numbers from 0 -> the parameter.
You must check if the parameter is an integer first before any calculation is made.
If the parameter is not a number, return a message stating, “The value passed is not a number”.
You are NOT allowed to use methods(!Number.isInteger(n)) or regular expressions(.match(/cat/g)).
Make sure to test your code effectively.*/

function sum(n) {
  // Check if the parameter is a valid integer without using (!Number.isInteger(n)) or regular expressions (.match(/cat/g)).
  if (typeof n !== 'number' || n % 1 !== 0) {
    return "The value passed is not a number";
  }

  let total = 0;

  // Calculate the sum from 0 to n (handles both positive and negative integers)
  if (n >= 0) {
    for (let i = 0; i <= n; i++) {
      total += i;
    }
  } else {
    for (let i = 0; i >= n; i--) {
      total += i;
    }
  }

  return total;
}

// === EFFECTIVE TEST SUITE ===

console.log("--- Valid Inputs ---");
console.log(sum(5));    // Expected output: 15 (0+1+2+3+4+5)
console.log(sum(0));    // Expected output: 0
console.log(sum(-3));   // Expected output: -6 (0 + -1 + -2 + -3)

console.log("\n--- Invalid Inputs ---");
console.log(sum("5"));  // Expected output: "The value passed is not a number"
console.log(sum(5.5));  // Expected output: "The value passed is not a number"
console.log(sum(true)); // Expected output: "The value passed is not a number"
console.log(sum([]));   // Expected output: "The value passed is not a number"
console.log(sum({}));   // Expected output: "The value passed is not a number"


/* TODO: Create a function called ‘factorial’ that takes in a number as a parameter.
The function will print the factorial of the entered number, e.g. factorial(4) ->4*3*2*1 //output 24. */
function factorial(n) {
  if (typeof n !== 'number' || n % 1 !== 0 || n < 0) {
    return "The value passed is not a valid non-negative integer";
  }
    let result = 1;
    for (let i = 1; i <= n; i++) {
      result *= i;
    }
    return result;
}

/* TODO: Create a function called 'funkyMath'. If this function is called with 2 arguments the function will subtract the first from the second.
If the functionis called with 3 arguments it will add all 3 numbers together.
If the function is called with 4 arguments it will add together argument 1 and 2 , 3 and 4 separately.
Then divide them accordingly, eg funkyMath(8,2,3,5) -> 8+2 divided by 3+5 -> 10/8 //output 1,25*/
function funkyMath(...args) {
  if (args.length === 2) {
    return args[1] - args[0];
  } else if (args.length === 3) {
    return args[0] + args[1] + args[2];
  } else if (args.length === 4) {
    let sum1 = args[0] + args[1];
    let sum2 = args[2] + args[3];
    return sum1 / sum2;
  } else {
    return "Invalid number of arguments";
  }
}

/* TODO: Create a loop that will remove all the odd numbers from the array and add them to a new array.
Use the current array [1, 2 , 33, 45, 6, 44]. Bonus: Make sure to arrange them from smallest to biggest.() */

let numbers = [1, 2, 33, 45, 6, 44];
let oddNumbers = [];
let evenNumbers = [];

for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] % 2 === 0) {
    evenNumbers.push(numbers[i]);
  } else {
    oddNumbers.push(numbers[i]);
  }
}

oddNumbers.sort((a, b) => a - b);
evenNumbers.sort((a, b) => a - b);

console.log("Odd Numbers (sorted):", oddNumbers);
console.log("Even Numbers (sorted):", evenNumbers);

/* TODO: Create an object called ‘me’ with properties of first name, last name, age, favourite colour, dream car.*/
let me = {
  firstName: "Karah",
  lastName: "Fisher",
  age: 24,
  favouriteColour: "purple",
  dreamCar: "Suzuki Jimny"
};

/* TODO: Create and add a new property and value of ‘favourite food’ to the object.*/
me.favouriteFood = "Pizza";

/* TODO: Now delete the age property from the object */
delete me.age;