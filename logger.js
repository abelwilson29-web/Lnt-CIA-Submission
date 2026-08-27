

const fs = require("fs");
const EventEmitter = require("events");


// ========================================================
// TASK 1: START APPLICATION
// ========================================================

console.log("====================================");
console.log("Task Logger Started");
console.log("====================================");


// ========================================================
// TASK 4: DATE AND TIMESTAMP
// ========================================================

// REPL example:
// new Date().toLocaleString()

const currentDate = new Date().toLocaleString();

console.log(`Application started at: ${currentDate}`);


// ========================================================
// TASK 2 & TASK 3: NON-BLOCKING fs.readFile()
// ========================================================

fs.readFile("tasks.txt", "utf8", (err, data) => {

    if (err) {
        console.log("Could not read tasks.txt:", err.message);
        return;
    }

    console.log("\n--- Current Tasks File ---");

    if (data.trim() === "") {
        console.log("No tasks saved yet.");
    } else {
        console.log(data);
    }
});

// This should print before the file contents
console.log("This message prints immediately after fs.readFile.");


// ========================================================
// TASK 8: CALLBACK FUNCTION
// ========================================================

function saveTaskCallback(task, callback) {

    const timestamp = new Date().toLocaleString();

    const taskData = `[${timestamp}] ${task}\n`;

    fs.appendFile("tasks.txt", taskData, (err) => {

        // Error-first callback
        if (err) {
            return callback(err);
        }

        callback(null);
    });
}


// ========================================================
// TASK 10: PROMISE-BASED FUNCTION
// ========================================================

function saveTaskPromise(task) {

    const timestamp = new Date().toLocaleString();

    const taskData = `[${timestamp}] ${task}\n`;

    return fs.promises.appendFile("tasks.txt", taskData);
}


// ========================================================
// TASK 14: EVENTEMITTER
// ========================================================

const taskEmitter = new EventEmitter();

// Listener for taskAdded event
taskEmitter.on("taskAdded", (task) => {

    console.log(`New task added: ${task}`);

});


// ========================================================
// TASK 11: ASYNC/AWAIT WITH TRY/CATCH
// ========================================================

async function saveTaskAsync(task) {

    try {

        await saveTaskPromise(task);

        console.log("Async/Await: Task saved successfully.");

        // Task 14: Emit event after saving
        taskEmitter.emit("taskAdded", task);

    } catch (err) {

        console.error(
            "Async/Await Error:",
            err.message
        );

    }

}


// ========================================================
// TASK 9: COUNT EXISTING TASKS
// ========================================================

let taskCount = 0;

fs.readFile("tasks.txt", "utf8", (err, data) => {

    if (!err && data.trim() !== "") {

        taskCount = data
            .trim()
            .split("\n")
            .length;

    }

});


// ========================================================
// TASK 9: setTimeout
// ========================================================

setTimeout(() => {

    console.log("\nReminder: review your tasks");

}, 5000);


// ========================================================
// TASK 9: setInterval
// ========================================================

const intervalId = setInterval(() => {

    console.log(
        `Number of tasks logged so far: ${taskCount}`
    );

}, 3000);


// Stop interval after 15 seconds

setTimeout(() => {

    clearInterval(intervalId);

    console.log(
        "\nTask counter stopped after 15 seconds."
    );

}, 15000);


// ========================================================
// TASK 13: EVENT LOOP DEMONSTRATION
// ========================================================

/*
Predicted Output:

Start
End
Promise
Timeout

Reason:

1. "Start" is synchronous.
2. setTimeout callback goes to the macrotask queue.
3. Promise.then callback goes to the microtask/job queue.
4. "End" is synchronous.
5. Microtasks execute before macrotasks.

Prediction confirmed after running the program.
*/

console.log("\n--- Event Loop Demonstration ---");

console.log("Start");

setTimeout(() => {

    console.log("Timeout");

}, 0);

Promise.resolve().then(() => {

    console.log("Promise");

});

console.log("End");


// ========================================================
// TASK 5: COMMAND-LINE ARGUMENT
// ========================================================

// Example:
// node logger.js "Complete Node.js assignment"

const task = process.argv.slice(2).join(" ");

const taskDescription =
    task || "Complete Node.js CIA 2 Practical";

console.log("\nTask entered:", taskDescription);


// ========================================================
// TASK 5: process.stdin
// ========================================================

console.log(
    "\nDo you want to save this task? (y/n)"
);

process.stdin.setEncoding("utf8");

process.stdin.once("data", async (input) => {

    const answer = input
        .trim()
        .toLowerCase();


    // ====================================================
    // IF USER ENTERS Y
    // ====================================================

    if (answer === "y") {

        console.log("\nSaving task...");


        // ================================================
        // TASK 8: CALLBACK DEMONSTRATION
        // ================================================

        saveTaskCallback(
            taskDescription + " - Callback Version",

            (err) => {

                if (err) {

                    console.error(
                        "Callback: Failed to save task:",
                        err.message
                    );

                } else {

                    console.log(
                        "Callback: Task saved successfully."
                    );

                }

            }
        );


        // ================================================
        // TASK 10: PROMISE DEMONSTRATION
        // ================================================

        saveTaskPromise(
            taskDescription + " - Promise Version"
        )

            .then(() => {

                console.log(
                    "Promise: Task saved successfully."
                );

            })

            .catch((err) => {

                console.error(
                    "Promise: Failed to save task:",
                    err.message
                );

            });


        // ================================================
        // TASK 11: ASYNC/AWAIT DEMONSTRATION
        // ================================================

        await saveTaskAsync(
            taskDescription + " - Async/Await Version"
        );


        // Three tasks were added
        taskCount += 3;


        console.log(
            "\nAll task-saving demonstrations completed."
        );


    }

    // ====================================================
    // IF USER ENTERS N
    // ====================================================

    else if (answer === "n") {

        console.log(
            "\nTask was not saved."
        );

    }

    // ====================================================
    // INVALID INPUT
    // ====================================================

    else {

        console.log(
            "\nInvalid response. Please enter y or n."
        );

    }


    console.log(
        "\nWaiting for Task 9 timer demonstrations..."
    );

});


// ========================================================
// TASK 6: NODEMON
// ========================================================

/*
Install Nodemon as a development dependency:

npm install --save-dev nodemon

Add this to package.json:

"scripts": {
    "start": "node logger.js",
    "dev": "nodemon logger.js"
}

Run:

npm run dev

Nodemon automatically restarts the application whenever
logger.js is modified and saved.
*/


// ========================================================
// TASK 7: DEBUGGING
// ========================================================

/*
Debugging example:

If a variable name is typed incorrectly:

console.log(taskDescriptio);

Node.js will show:

ReferenceError: taskDescriptio is not defined

To debug, run:

node --inspect logger.js

Or use the VS Code debugger.

The error location and line number help identify the
incorrect variable name. The typo can then be corrected to:

console.log(taskDescription);
*/


// ========================================================
// TASK 12: CALL STACK AND CALLBACK QUEUE
// ========================================================

/*
Execution flow of saveTaskAsync():

1. saveTaskAsync() is pushed onto the call stack.
2. saveTaskPromise() starts the asynchronous file operation.
3. await pauses saveTaskAsync().
4. The file operation is handled asynchronously by Node.js.
5. When the operation completes, its Promise resolution
   is placed in the microtask/job queue.
6. The event loop moves the callback to the call stack.
7. saveTaskAsync() continues execution.
8. The taskAdded event is emitted.

Recursive function that can cause stack overflow:

function recursiveFunction() {
    recursiveFunction();
}

Calling recursiveFunction() repeatedly adds function calls
to the call stack until JavaScript throws:

RangeError: Maximum call stack size exceeded

Fix:
Use a base condition in recursion or use an iterative loop.
*/


// ========================================================
// TASK 15: NODE MODULE TYPES
// ========================================================

/*
Core Module:
Example: fs
It is built into Node.js.

Local Module:
A JavaScript file created by the developer and imported
using require("./moduleName").

Third-Party Module:
A package installed using npm.
Example: express

In this single-file version, all functions are kept inside
logger.js for easy execution.

For Task 15 specifically, these functions can be moved into
taskModule.js and imported using require().
*/