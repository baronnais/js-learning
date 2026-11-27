console.log("hello, World");
let name = "Baron";
console.log("Hello, " + name);
console.log("Welcome to JavaScript!");

// 1. SELECT: find the sign, the doorbell, and the shelf
const title = document.querySelector("#title");
const btn = document.querySelector("#btn");
const list = document.querySelector("#list");

// 2. CHANGE: repaint the sign
title.textContent = "Welcome to my page";
title.style.color = "Tomato";

// 3. LISTEN: when the doorbell is pressed...
btn.addEventListener("click", function () {
  // CREATE: add a new item to the shelf
  const newItem = document.createElement("li");
  newItem.textContent = "I was created by JavaScript!";
  list.appendChild(newItem);

  // CHANGE: repaint the sign when the doorbell is pressed
  title.style.color = "blue";
});