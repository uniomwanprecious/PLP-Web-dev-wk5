// script.js

// Part 1: Variable Declarations and Conditionals
//------------------------------------------------

// Declare a variable to store the user's name.
let userName = "Alex";
console.log(`Hello, ${userName}! Welcome to the JavaScript assignment.`);

// Use a conditional statement to check a simple condition.
const hasCompletedAllParts = false;
if (hasCompletedAllParts) {
    console.log("Congratulations! You have completed the assignment.");
} else {
    console.log("Keep up the great work. There's more to do!");
}


// Part 2: Custom Functions
//-------------------------

// Function 1: A function to calculate and return the area of a rectangle.
function calculateArea(width, height) {
    return width * height;
}
let area = calculateArea(10, 5);
console.log(`The area is: ${area}`);

// Function 2: A function that toggles a CSS class on an element.
// Note: This requires an element with an ID and CSS rules for the 'active' class.
function toggleActiveClass(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.classList.toggle('active');
        console.log(`Toggled 'active' class on element with ID: ${elementId}`);
    } else {
        console.error(`Element with ID '${elementId}' not found.`);
    }
}


// Part 3: Loop Examples
//-----------------------

// Loop 1: A for loop to iterate over an array and log each item.
const fruits = ['apple', 'banana', 'cherry'];
console.log("Listing fruits with a for loop:");
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// Loop 2: A forEach loop to iterate and perform an action on each item.
const numbers = [10, 20, 30];
let total = 0;
console.log("Summing numbers with a forEach loop:");
numbers.forEach(num => {
    total += num;
});
console.log(`The total is: ${total}`);


// Part 4: DOM Interactions
//--------------------------

// DOM Interaction 1: Change the text content of a pre-existing element.
const messageElement = document.getElementById('domMessage');
if (messageElement) {
    messageElement.textContent = "This text was successfully changed by JavaScript!";
}

// DOM Interaction 2: Add an event listener to a pre-existing button.
const myButton = document.getElementById('domButton');
if (myButton) {
    myButton.addEventListener('click', () => {
        alert('The button was clicked! This is an event listener in action.');
    });
}

// DOM Interaction 3: Create a new element and append it to the page.
const newParagraph = document.createElement('p');
newParagraph.textContent = "This paragraph was dynamically created with JavaScript!";
const container = document.getElementById('newElementContainer');
if (container) {
    container.appendChild(newParagraph);
}