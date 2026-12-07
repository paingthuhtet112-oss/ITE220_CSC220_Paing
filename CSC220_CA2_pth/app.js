/* ============================================================

  CSC220 Web Development II

  Guided Lab - Class Activity 2: Live User Directory

  MODEL ANSWER (complete solution, Steps 3 to 13)

  ============================================================ */





/* ---------- PART 2: practise promises (Steps 3 to 5) ---------- */



// Step 3: a fake slow task that always succeeds.

// It returns a promise, so we can use .then() or await on it.

const delay = (ms, value) =>

 new Promise((resolve) => setTimeout(() => resolve(value), ms));



// Step 5: the same idea, but it fails when the value is "broken".

// resolve() = success, reject() = failure.

const step = (ms, value) =>

 new Promise((resolve, reject) => {

  setTimeout(() => {

   if (value === "broken") {

    reject(new Error("This step is broken"));

   } else {

    resolve(value);

   }

  }, ms);

 });





/* ---------- PART 3: the same chain with async/await (Steps 6 and 7) ---------- */



// Each await pauses inside this function until the promise finishes.

// try = what we want to happen

// catch = what to do if any await above fails

// finally = always runs, success or failure

const runLights = async () => {

 try {

  console.log(await step(500, "red"));

  console.log(await step(2000, "green"));

  console.log(await step(1000, "yellow"));

 } catch (err) {

  console.log("Stopped:", err.message);

 } finally {

  console.log("Traffic light finished.");

 }

};



// Step 7: commented out so it does not run on every refresh.

// Run it by hand in the Console: runLights()

// runLights();





/* ---------- PARTS 4 and 5: the real app (Steps 9 to 13) ---------- */



const url = "https://jsonplaceholder.typicode.com/users";



// Find the three elements we need on the page.

const loadButton = document.querySelector("#load");

const statusEl = document.querySelector("#status");

const userList = document.querySelector("#users");



const showUsers = async () => {

 // --- STATE 1: loading -------------------------------------

 statusEl.classList.remove("error"); // clear any old red message

 statusEl.textContent = "Loading...";

 userList.innerHTML = "";       // clear the old results



 try {

  // 1st await: the response (headers and status, not the data yet)

  const res = await fetch(url);



  // fetch() does NOT fail on a 404, so we must check it ourselves.

  if (!res.ok) {

   throw new Error(`HTTP ${res.status}`);

  }



  // 2nd await: read the body and turn the JSON into an array

  const users = await res.json();

  console.log(users); // for the developer, not the user



  // --- STATE 2: data --------------------------------------

  // map() makes one <li> per user, join("") glues them together.

  // ({ name, email }) is destructuring - it takes those two

  // properties out of each user object.

  userList.innerHTML = users

   .map(({ name, email }) => `<li>${name} — <span>${email}</span></li>`)

   .join("");



  statusEl.textContent = `${users.length} users loaded.`;

 } catch (err) {

  // --- STATE 3: error -------------------------------------

  // The user sees a simple sentence...

  statusEl.classList.add("error");

  statusEl.textContent = "Sorry, the users could not be loaded.";

  // ...and the real message goes to the Console for the developer.

  console.error(err.message);

 }

};



loadButton.addEventListener("click", showUsers);