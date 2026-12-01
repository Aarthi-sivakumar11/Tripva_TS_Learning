import assert from "node:assert/strict";

//Task 1. EASY Write calculateTotalFare and one test for it in the Arrange, Act, Assert style, with a comment above each part

function calculateTotalFare(seatFare: number, seats: number, gstRate: number): number {

    const base = seatFare * seats;

    return Math.round(base + base * gstRate);
}


// ARRANGE - prepare data
const seatFare = 650;
const seats = 2;
const gstRate = 0.05;
const expected = 1365;

// ACT - Call function
const actual = calculateTotalFare(seatFare, seats, gstRate);

// ASSERT - Compare the Actual vs exp result
assert.equal(actual, expected);



//Task 2. EASY Use node:assert/strict to check three things about a booking object: the PNR matches /^TRV\d{4}$/, it has at least one seat, and its status is "CONFIRMED".

const booking = {pnr: "TRV1234", seats: ["L1"], status: "CONFIRMED"};

// check PNR
assert.match(booking.pnr, /^TRV\d{4}$/);

// check at least one seat
assert.ok(booking.seats.length >= 1);

// check status
assert.equal(booking.status, "CONFIRMED");

console.log("All booking checks passed");


//Task 3. MEDIUM Add a describe(name, fn) function to the mini runner that prints the suite name before its tests. Group the seat tests into a suite.

function describe(name: string, fn: () => void): void 
{
    console.log(`\nSuite: ${name}`);
    fn();
}

describe("Seat validation", () => {

        test("allows 1 seat", () => {
                if (!seatsAreValid(1)) 
                {
                    throw new Error("1 should be valid");
                }
            }
        );

        test("rejects 7 seats", () => {
                if (seatsAreValid(7)) 
               {
                    throw new Error("7 should be invalid");
                }
            }
        );
    }
);


//Task 4. MEDIUM Requirement: "A passenger's age must be between 1 and 120." Write a data-driven test with at least 8 rows covering positive, negative and boundary values.

function isValidAge(age: number): boolean 
{
    return Number.isInteger(age)  && age >= 1  && age <= 120;
}

//Data-driven testing - Instead of writing 8 separate tests, one test body + many data rows
const cases: [number, boolean, string][] = [
    [50, true, "positive"],
    [1, true, "minimum"],
    [120, true, "maximum"],
    [0, false, "below minimum"],
    [121, false, "above maximum"],
    [-5, false, "negative"],
    [1.5, false, "decimal"],
    [NaN, false, "NaN"]
];

for (const [age, expected, label] of cases) 
{
    assert.equal(isValidAge(age), expected, label);
    console.log(`PASS: ${label}`);
}


//Task 5. MEDIUM Write a function isValidPnr(pnr: string): boolean (format: TRV followed by exactly 4 digits) and test it with the Node.js test runner (npx tsx --test).

function isValidPnr(pnr: string): boolean 
{
    return /^TRV\d{4}$/.test(pnr);
}


test("valid PNR", () => {
        assert.equal(isValidPnr("TRV1234"), true);
    }
);

test("invalid PNR", () => {
        assert.equal(isValidPnr("TRV123"), false);
});



//Task 6. HARD Extend the mini runner so that it supports test.skip(name, fn) and test.only(name, fn), and prints skipped tests separately in the summary.

// A test function can be synchronous or asynchronous.

type TestFn = () => void | Promise<void>;

// Stores the result of one test
interface TestResult {
    name: string;
    passed: boolean;
    skipped?: boolean;
    error?: string;
    durationMs: number;
}

// Stores a registered test
interface TestCase {
    name: string;
    fn: TestFn;
    skipped: boolean;
    only: boolean;
}

// All registered tests are stored here
const tests: TestCase[] = [];

// Normal test
function test(name: string, fn: TestFn): void {
    tests.push({name, fn, skipped: false, only: false});
}

// Skipped test
test.skip = function (name: string, fn: TestFn): void {    //function should not execute
    tests.push({name, fn, skipped: true, only: false});
};

// one test.only() exists, the runner should run only the .only tests. Normal tests and skipped tests should not run.
test.only = function (name: string, fn: TestFn): void {
    tests.push({name, fn, skipped: false, only: true});
};

// Run all selected tests
async function runAll(): Promise<void> {
    const results: TestResult[] = [];

    // Check whether at least one test.only() exists.
    const hasOnly = tests.some(t => t.only);

    for (const t of tests) 
   {

        // If test.skip() was used, do not run the test.
        if (t.skipped) {
            results.push({name: t.name, passed: true, skipped: true, durationMs: 0
            });

            continue;
        }

        // If test.only() exists, run only those tests.
        if (hasOnly && !t.only) {
            continue;
        }

        const start = Date.now();

        try {
            await t.fn();
            results.push({name: t.name, passed: true, durationMs: Date.now() - start});
        } 

        catch (error) {
            results.push({name: t.name, passed: false, error: (error as Error).message, durationMs: Date.now() - start});
        }
    }

    // Print the results.
    for (const r of results) {

        if (r.skipped) {
            console.log(`SKIP ${r.name}`);
            continue;
        }

        const mark = r.passed ? "PASS" : "FAIL";

        console.log(
            `${mark} ${r.name} (${r.durationMs} ms)`
        );

        if (r.error) {
            console.log(`  ${r.error}`);
        }
    }

    // Count skipped and failed tests.
    const skipped = results.filter(r => r.skipped).length;
    const failed = results.filter(r => !r.passed && !r.skipped).length;
    const passed = results.filter(r => r.passed && !r.skipped).length;

    console.log(
        `\n${results.length} tests, ` +
        `${passed} passed, ` +
        `${failed} failed, ` +
        `${skipped} skipped`
    );

    // Exit with failure if any executed test failed.
    process.exitCode = failed > 0 ? 1 : 0;
}


//Test
function seatsAreValid(count: number): boolean {
    return Number.isInteger(count) && count >= 1 && count <= 6;
}

// Normal test
test("allows 1 seat", () => {
    if (!seatsAreValid(1)) {
        throw new Error("1 seat should be valid");
    }
});

// Normal test
test("rejects 7 seats", () => {
    if (seatsAreValid(7)) {
        throw new Error("7 seats should be invalid");
    }
});

// Skipped test
test.skip("rejects 0 seats", () => {
    if (seatsAreValid(0)) {
        throw new Error("0 seats should be invalid");
    }
});

// Only test
test.only("allows 6 seats", () => {
    if (!seatsAreValid(6)) {
        throw new Error("6 seats should be valid");
    }
});

runAll();




/*Task 7. HARD Look at a flaky manual scenario from your own experience (or invent one for Tripva). Write down its likely cause, and describe in 5 to 10 lines how you would design the automated test to avoid flakiness.

Flaky scenario: Seat selection 

1. Scenario: Select an available seat and continue to passenger details.
2. Sometimes the test passes, but sometimes it fails with “Seat is no longer available"
3. Likely cause: the seat availability API response is slow or the seat is being updated by another user
4. I would use a unique test bus/seat or test data created specifically for the test
5. I would wait for the seat to become available instead of using a fixed wait like waitForTimeout()
6. I would use Playwright's auto-waiting assertions to wait for the expected seat.
7. Each test would create its own starting data so it does not depend on another test
8. I would also check the API response before selecting the seat to make sure the seat is actually available

*/