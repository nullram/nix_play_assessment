"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const assert = require("node:assert");
const lruCache_1 = require("./lruCache");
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
    // Ensures LRU eviction removes the least recently accessed entry when full.
    testCase("evicts least recently used", () => {
        const cache = new lruCache_1.LRUCache(2);
        cache.put(1, 10);
        cache.put(2, 20);
        assert.strictEqual(cache.get(1), 10);
        cache.put(3, 30);
        assert.strictEqual(cache.get(2), -1);
        assert.strictEqual(cache.get(1), 10);
        assert.strictEqual(cache.get(3), 30);
    });
    // Verifies expired entries are removed on access and return -1.
    testCase("expires entries on access", () => {
        const originalNow = Date.now;
        let now = 1000;
        Date.now = () => now;
        const cache = new lruCache_1.LRUCache(2);
        cache.put(1, 10, 100);
        assert.strictEqual(cache.get(1), 10);
        now += 101;
        assert.strictEqual(cache.get(1), -1);
        Date.now = originalNow;
    });
    // Confirms updating an existing key refreshes its TTL and value.
    testCase("updates ttl on overwrite", () => {
        const originalNow = Date.now;
        let now = 2000;
        Date.now = () => now;
        const cache = new lruCache_1.LRUCache(2);
        cache.put(1, 10, 50);
        now += 25;
        cache.put(1, 20);
        now += 1000;
        assert.strictEqual(cache.get(1), 20);
        Date.now = originalNow;
    });
    // Ensures non-positive TTL does not store the entry at all.
    testCase("negative ttl expires immediately", () => {
        const cache = new lruCache_1.LRUCache(2);
        cache.put(1, 10, -5);
        assert.strictEqual(cache.get(1), -1);
    });
    // Verifies capacity=0 behaves as a no-op cache.
    testCase("capacity zero stores nothing", () => {
        const cache = new lruCache_1.LRUCache(0);
        cache.put(1, 10);
        assert.strictEqual(cache.get(1), -1);
    });
    // Validates error handling for invalid capacity and non-integer keys.
    testCase("invalid inputs throw", () => {
        assert.throws(() => new lruCache_1.LRUCache(-1), RangeError);
        assert.throws(() => new lruCache_1.LRUCache(1.5), RangeError);
        const cache = new lruCache_1.LRUCache(1);
        assert.throws(() => cache.put(1.1, 10), TypeError);
        assert.throws(() => cache.get(Number.NaN), TypeError);
    });
    console.log(`Summary: ${passed} passed, ${failed} failed`);
    if (failed > 0) {
        process.exitCode = 1;
    }
}
runTests();
