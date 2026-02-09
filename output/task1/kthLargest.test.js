"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const assert = require("node:assert");
const kthLargest_1 = require("./kthLargest");
function runTests() {
    let passed = 0;
    let failed = 0;
    const logCase = (label) => {
        console.log(`Running: ${label}`);
    };
    const testCase = (label, fn) => {
        logCase(label);
        try {
            fn();
            passed += 1;
            console.log(`PASS: ${label}`);
        }
        catch (error) {
            failed += 1;
            const message = error instanceof Error ? error.message : String(error);
            console.log(`FAIL: ${label} -> ${message}`);
        }
    };
    // Typical unsorted input; kth largest from mixed values.
    testCase("mixed values, rank=2", () => {
        assert.strictEqual((0, kthLargest_1.findKthLargestElement)([3, 2, 1, 5, 6, 4], 2), 5);
    });
    // Duplicates count as separate positions; 4th largest is 4.
    testCase("duplicates, rank=4", () => {
        assert.strictEqual((0, kthLargest_1.findKthLargestElement)([3, 2, 3, 1, 2, 4, 5, 5, 6], 4), 4);
    });
    // Single-element array; rank=1 returns that element.
    testCase("single element, rank=1", () => {
        assert.strictEqual((0, kthLargest_1.findKthLargestElement)([7], 1), 7);
    });
    // Rank equals array length; returns the smallest element.
    testCase("rank equals length", () => {
        assert.strictEqual((0, kthLargest_1.findKthLargestElement)([1, 2, 3, 4], 4), 1);
    });
    // All elements equal; any valid rank returns the same value.
    testCase("all equal values", () => {
        assert.strictEqual((0, kthLargest_1.findKthLargestElement)([2, 2, 2, 2], 3), 2);
    });
    // Empty array should throw.
    testCase("empty array throws", () => {
        assert.throws(() => (0, kthLargest_1.findKthLargestElement)([], 1), RangeError);
    });
    // Rank below range should throw.
    testCase("rank below range throws", () => {
        assert.throws(() => (0, kthLargest_1.findKthLargestElement)([1, 2, 3], 0), RangeError);
    });
    // Rank above range should throw.
    testCase("rank above range throws", () => {
        assert.throws(() => (0, kthLargest_1.findKthLargestElement)([1, 2, 3], 4), RangeError);
    });
    console.log(`Summary: ${passed} passed, ${failed} failed`);
    if (failed > 0) {
        process.exitCode = 1;
    }
}
runTests();
