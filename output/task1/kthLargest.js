"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findKthLargestElement = findKthLargestElement;
/**
 * Finds the kth largest element in an unsorted array using quickselect.
 *
 * @param nums - Array of integers.
 * @param rank - 1-based rank for the largest element.
 * @returns The kth largest element.
 * @throws {RangeError} When k is out of range or nums is empty.
 *
 * Time complexity: O(n) average, O(n^2) worst-case.
 * Space complexity: O(1) extra (in-place partitioning).
 */
function findKthLargestElement(nums, rank) {
    if (!Array.isArray(nums) || nums.length === 0) {
        throw new RangeError("nums must be a non-empty array");
    }
    if (!Number.isInteger(rank) || rank < 1 || rank > nums.length) {
        throw new RangeError("rank must be an integer within [1, nums.length]");
    }
    // Convert kth largest to (n - k)th smallest index.
    const targetIndex = nums.length - rank;
    let left = 0;
    let right = nums.length - 1;
    while (left <= right) {
        const pivotIndex = randomInt(left, right);
        const finalPivotIndex = partition(nums, left, right, pivotIndex);
        if (finalPivotIndex === targetIndex) {
            return nums[finalPivotIndex];
        }
        if (finalPivotIndex < targetIndex) {
            left = finalPivotIndex + 1;
        }
        else {
            right = finalPivotIndex - 1;
        }
    }
    // This should never be reached if inputs are valid.
    throw new Error("Unexpected state while selecting kth largest element");
}
/**
 * Partitions the array around the pivot so smaller values are on the left.
 * Returns the final index of the pivot.
 */
function partition(nums, left, right, pivotIndex) {
    const pivotValue = nums[pivotIndex];
    swap(nums, pivotIndex, right);
    let storeIndex = left;
    for (let i = left; i < right; i += 1) {
        if (nums[i] < pivotValue) {
            swap(nums, storeIndex, i);
            storeIndex += 1;
        }
    }
    swap(nums, storeIndex, right);
    return storeIndex;
}
/**
 * Swaps two elements in-place.
 */
function swap(nums, i, j) {
    const temp = nums[i];
    nums[i] = nums[j];
    nums[j] = temp;
}
/**
 * Returns a random integer in the inclusive range [min, max].
 */
function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
