// Phase 0 Milestone — Fetching data from a public API
// Run this with: node fetch-practice.js
// Requires Node.js v18 or newer (fetch is built-in from v18)

// We're using JSONPlaceholder — a free fake API for practice
// It returns fake users, posts, todos etc. No sign-up needed.

async function getUser() {
  console.log("Fetching user data...");

  // fetch() makes an HTTP GET request to the URL
  // await pauses here until the response arrives
  const response = await fetch("https://jsonplaceholder.typicode.com/users/1");

  // The response comes back as raw HTTP — we convert it to JSON
  const user = await response.json();

  // Now `user` is a plain JavaScript object we can use
  console.log("User name:", user.name);
  console.log("Email:", user.email);
  console.log("City:", user.address.city);
  console.log("Company:", user.company.name);
}

async function getAllTodos() {
  console.log("\nFetching todos...");

  const response = await fetch("https://jsonplaceholder.typicode.com/todos");
  const todos = await response.json();

  // todos is an array of 200 items — let's just look at the first 5
  const firstFive = todos.slice(0, 5);

  console.log("First 5 todos:");
  firstFive.forEach(function (todo) {
    const status = todo.completed ? "Done" : "Pending";
    console.log(`  [${status}] ${todo.title}`);
  });

  console.log(`\nTotal todos in API: ${todos.length}`);
}

async function main() {
  // try/catch handles errors — e.g. no internet, bad URL
  try {
    await getUser();
    await getAllTodos();
    console.log("\nAll done!");
  } catch (error) {
    console.log("Something went wrong:", error.message);
  }
}

// This actually starts the program
main();
