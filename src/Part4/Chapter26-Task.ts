/*
//practice the breakpoints
const bookings = [
    { id: 101, fare: 500 },
    { id: 999, fare: 800 },
    { id: 103, fare: 600 }
];

for (const booking of bookings) {
    console.log(booking.id);      //logpoint
}


//Debugger statement
const fare = 500;
console.log("Before breakpoint");
debugger;
console.log("After breakpoint");
*/

//Task 1. EASY Write a program that crashes with TypeError: Cannot read properties of undefined. Read the stack trace and write down the file, line and function where it happened. Then fix it properly.
/*
function printPassengerName(): void {
  // passenger has no value
  let passenger;

  // This line will cause a TypeError
  console.log(passenger.name);
}

printPassengerName();

Error : console.log(passenger.name);                                                                                                                                
                        ^                                                                                                                                                                                                                                 
TypeError: Cannot read properties of undefined (reading 'name')
 at printPassengerName (D:\Users\Dell\Desktop\Tripva Typescript Assignments\src\Part4\Chapter26-Task.ts:27:25)
*/

//Fix the code
function printPassengerName(): void {
  // Give passenger a proper value
  const passenger = {
    name: "Joy",
  };

  console.log(passenger.name);
}

printPassengerName();

//Task 2. EASY Create an array of five bus objects and print it with console.log, console.table and console.dir(..., { depth: null }). Write one line about when you would use each.

interface Bus {
  busId: number;
  busName: string;
  busType: string;
  fare: number;
}

const buses: Bus[] = [
  { busId: 101, busName: "Volvo", busType: "AC Sleeper", fare: 1200 },
  { busId: 102, busName: "Ashok Leyland", busType: "Non-AC Seater", fare: 500 },
  { busId: 103, busName: "Scania", busType: "AC Seater", fare: 800 },
  { busId: 104, busName: "Bharat Benz", busType: "AC Sleeper", fare: 1500 },
  { busId: 105, busName: "Tata", busType: "Non-AC Sleeper", fare: 900 },
];

// Print using console.log() for general-purpose printing
console.log("Bus Details:");
console.log(buses);

// Print using console.table() for display data in table
console.log("Bus Table:");
console.table(buses);

// Print using console.dir() for display detailed object structure
console.log("Bus object structure:");
console.dir(buses, { depth: null });

//Task 3. EASY Set a breakpoint inside a loop and run the file in the JavaScript Debug Terminal. Step through the loop with F10 and watch the loop variable in the Variables panel.
//Breakpoint pauses the program at a particular line so we can inspect the values
{
  const seats: string[] = ["U1", "U2", "U3", "U4", "U5"];

  for (let i = 0; i < seats.length; i++) {
    //set a breakpoint
    const currentSeat = seats[i];
    console.log("Current seat:", currentSeat);
  }
}

//Task 4. MEDIUM Add a conditional breakpoint that pauses only when seat === "U3" inside a loop over 10 seats. Then replace it with a logpoint that prints each seat.
//conditional breakpoint pauses the program only when a given condition is true, so the debugger to pause only when seat === "U3"
//Then replace the conditional breakpoint with a logpoint. Logpoint prints a message without stopping the program

const seats: string[] = ["U1", "U2", "U3", "U4", "U5", "L1", "L2", "L3", "L4", "L5"];

for (const seat of seats) {
  console.log("Checking seat:", seat);
}

////Task 5. MEDIUM Set up ESLint and Prettier in your practice project with the configuration in this chapter. Write a file with a missing await, a == comparison and an unused variable, run npm run lint,and fix every problem it reports.

//ESLint - Finds coding mistakes and bad coding practices
//Prettier - Automatically formats code

/*
async function getFare(): Promise<number> {
  return 500;
}

async function checkFare(): Promise<void> {
  // Missing await
  getFare();

  // Using == instead of ===
  if (500 == 500) {
    console.log("Fare matched");
  }

  // Unused variable
  const passengerName = "Arun";
}

checkFare();

  111:1   error    Async function 'checkFare' has no 'await' expression                                                                                                                @typescript-eslint/require-await
  113:3   error    Promises must be awaited, end with a call to .catch, end with a call to .then with a rejection handler or be ex
  116:11  error    Expected '===' and instead saw '=='                                                                                                                                 eqeqeq
  121:9   warning  'passengerName' is assigned a value but never used  
  */

// Fixed code

async function getFare(): Promise<number> {
  return 500;
}

async function checkFare(): Promise<void> {
  //Added await
  const fare = await getFare();

  //Changed == to ===
  if (fare === 500) {
    console.log("Fare matched");
  }

  //Removed the unused variable
}
checkFare();

//Task 6. MEDIUM Take the beginner function f(d: any) from section 26.11 and write three tests for the clean version confirmedRevenue (empty list, mixed statuses, zero fare).

import test from "node:test";
import assert from "node:assert/strict";

type BookingStatus = "PENDING" | "CONFIRMED" | "CANCELLED";

interface Booking {
  pnr: string;
  status: BookingStatus;
  fare: number;
}

const GST_RATE = 0.05;

// calculate fare with GST
function withGst(amount: number): number {
  return amount * (1 + GST_RATE);
}

// calculate confirmed booking revenue
function confirmedRevenue(bookings: readonly Booking[]): number {
  return bookings
    .filter((booking) => booking.status === "CONFIRMED" && booking.fare > 0)
    .reduce((total, booking) => total + withGst(booking.fare), 0);
}

// Test1 - empty booking list

test("should return 0 for an empty booking list", () => {
  const bookings: Booking[] = []; //no booking are available
  const result = confirmedRevenue(bookings);
  assert.equal(result, 0);
});

// Test2- mixed booking statuses

test("should calculate revenue only for confirmed bookings", () => {
  const bookings: Booking[] = [
    { pnr: "TRV1001", status: "CONFIRMED", fare: 1000 },
    { pnr: "TRV1002", status: "PENDING", fare: 200 }, //ignore
    { pnr: "TRV1003", status: "CANCELLED", fare: 300 }, //ignore
    { pnr: "TRV1004", status: "CONFIRMED", fare: 500 },
  ];

  const result = confirmedRevenue(bookings);
  assert.equal(result, 1575);
});

// Test 3: Zero fare

test("should ignore confirmed bookings with zero fare", () => {
  const bookings: Booking[] = [
    { pnr: "TRV1005", status: "CONFIRMED", fare: 0 }, //first condition is true second condition is false. In && operator both condition must be satisfy
  ];

  const result = confirmedRevenue(bookings);

  assert.equal(result, 0);
});

/*
Task 7. HARD The following function should return the number of available seats, but it has three bugs. Find and fix them, and explain each one: 
function available(seats: { id: string; booked: boolean }[]) {
    let c = 0;

    for (let i = 1; i < seats.length; i++) {
        if (seats[i].booked = false)
            c++;
    }

    return c;
}
*/

/*
Bug 1: Loop starts from 1 instead of 0
Correct: for (let i = 0; i < seats.length; i++)    // bcs array indexing starts from 0. Starting from 1 skips the first seat.

Bug 2: Using = instead of comparison
Correct: if (seats[i].booked === false)

Bug 3: The condition never becomes true
The condition evaluates to false, so the counter never increases.
*/

//Fix the code
{
  function available(seats: { id: string; booked: boolean }[]): number {
    let count = 0;

    // Start from index 0
    for (let i = 0; i < seats.length; i++) {
      // Check whether the seat is available
      if (seats[i].booked === false) {
        count++;
      }
    }
    return count;
  }

  // Create seat data
  const seats = [
    { id: "U1", booked: true },
    { id: "U2", booked: false },
    { id: "U3", booked: true },
    { id: "U4", booked: false },
    { id: "U5", booked: false },
  ];

  // Call the function
  console.log("Available seats:", available(seats));
}

/*
Task 8. HARD Review a classmate's solution to any Hard assignment from Chapters 20 to 25 using the code review checklist in section 26.12. Write at least five review comments, each with the reason and a suggested fix.

1. Type Safety
- Issue: used any for API response data.
- Reason: Using any removes TypeScript type safety.
- Suggestion: Use unknown and validate the data with a type guard.

2. Return Type
- Issue: The function does not have a return type.
- Reason: Return types make the function easier to understand.
- Suggestion: Add an appropriate return type, such as : number.

3. Test Data
- Issue: The test uses a hard-coded staging URL.
- Reason: It may not work when running tests in another environment.
- Suggestion: Use process.env.BASE_URL instead.

4. Test Structure
- Issue: The test changes shared test data.
- Reason: It may affect other tests that use the same data.
- Suggestion: Create a new object for each test or use readonly data.

5. Assertions
- Issue: The test does not contain an assertion.
- Reason: Printing PASS does not actually verify whether the test requirement is satisfied.
- Suggestion: Use assert.equal() or assert.ok() to check the expected result.

*/
