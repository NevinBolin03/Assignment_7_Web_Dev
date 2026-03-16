console.log("Hello World!");

// Problem 1
// Create an array called favoriteFoods with 5 foods
let favoriteFoods = [
  "steak",
  "porkchops",
  "fried chicken",
  "spaghetti",
  "tacos"
];

// Problem 2
// Create an array called popularFoods with 10 foods
let popularFoods = [
  "steak",
  "porkchops",
  "fried chicken",
  "spaghetti",
  "tacos",
  "pizza",
  "fruit",
  "venison",
  "burgers",
  "salad"
];

// Problem 3
// Loop through favoriteFoods and print each item
for (let i = 0; i < favoriteFoods.length; i++) {
  console.log(favoriteFoods[i]);
}

// Problem 4
// Write a function that takes a food as a parameter
function describeFood(food) {
  console.log("One food I really like is " + food);
}

// Problem 5
// Call the function using one food from your array
describeFood(favoriteFoods[0]);

// Problem 6
// Use a conditional to check if tacos are in favoriteFoods
if (favoriteFoods.includes("tacos")) {
  console.log("Tacos are one of my favorite foods.");
} else {
  console.log("Tacos are not in my favorite foods.");
}

// Problem 7
// Loop through popularFoods and print them
for (let i = 0; i < popularFoods.length; i++) {
  console.log(popularFoods[i]);
}

// Problem 8
// Compare the lengths of the arrays
if (favoriteFoods.length > popularFoods.length) {
  console.log("favoriteFoods has more items.");
} else if (favoriteFoods.length < popularFoods.length) {
  console.log("popularFoods has more items.");
} else {
  console.log("Both arrays have the same number of items.");
}

// Problem 9
// Find the index of burgers in the popularFoods array
console.log(popularFoods.indexOf("burgers"));

// Problem 10
// Print a final message summarizing your favorite foods
console.log("My favorite foods are: " + favoriteFoods.join(", "));