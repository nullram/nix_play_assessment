"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LRUCache = void 0;
/**
 * LRU cache with optional per-entry expiration (TTL in milliseconds).
 *
 * Time complexity: O(1) average for get/put.
 * Space complexity: O(capacity).
 */
class LRUCache {
    /**
     * @param capacity - Maximum number of entries (0 allows no storage).
     * @throws {RangeError} When capacity is negative or not an integer.
     */
    constructor(capacity) {
        this.head = null;
        this.tail = null;
        if (!Number.isInteger(capacity) || capacity < 0) {
            throw new RangeError("capacity must be a non-negative integer");
        }
        this.capacity = capacity;
        this.map = new Map();
    }
    /**
     * Inserts or updates a key-value pair.
     *
     * @param key - Integer key.
     * @param value - Value to store.
     * @param ttl - Optional time-to-live in milliseconds; <= 0 means immediate expiration.
     */
    put(key, value, ttl) {
        this.assertKey(key);
        if (ttl !== undefined && (!Number.isFinite(ttl) || Number.isNaN(ttl))) {
            throw new TypeError("ttl must be a finite number if provided");
        }
        if (this.capacity === 0) {
            return;
        }
        if (ttl !== undefined && ttl <= 0) {
            this.removeByKey(key);
            return;
        }
        const expiresAt = ttl === undefined ? null : Date.now() + ttl;
        const existing = this.map.get(key);
        if (existing) {
            existing.value = value;
            existing.expiresAt = expiresAt;
            this.moveToFront(existing);
            return;
        }
        if (this.map.size >= this.capacity) {
            this.evictLeastRecentlyUsed();
        }
        const node = new ListNode(key, value, expiresAt);
        this.addToFront(node);
        this.map.set(key, node);
    }
    /**
     * Returns the value for key if present and not expired; otherwise -1.
     * Accessing a key updates its recency.
     */
    get(key) {
        this.assertKey(key);
        const node = this.map.get(key);
        if (!node) {
            return -1;
        }
        if (this.isExpired(node)) {
            this.removeNode(node);
            this.map.delete(key);
            return -1;
        }
        this.moveToFront(node);
        return node.value;
    }
    assertKey(key) {
        if (!Number.isInteger(key)) {
            throw new TypeError("key must be an integer");
        }
    }
    isExpired(node) {
        return node.expiresAt !== null && node.expiresAt <= Date.now();
    }
    removeByKey(key) {
        const node = this.map.get(key);
        if (!node) {
            return;
        }
        this.removeNode(node);
        this.map.delete(key);
    }
    evictLeastRecentlyUsed() {
        if (!this.tail) {
            return;
        }
        this.map.delete(this.tail.key);
        this.removeNode(this.tail);
    }
    moveToFront(node) {
        if (node === this.head) {
            return;
        }
        this.removeNode(node);
        this.addToFront(node);
    }
    addToFront(node) {
        node.prev = null;
        node.next = this.head;
        if (this.head) {
            this.head.prev = node;
        }
        this.head = node;
        if (!this.tail) {
            this.tail = node;
        }
    }
    removeNode(node) {
        if (node.prev) {
            node.prev.next = node.next;
        }
        else {
            this.head = node.next;
        }
        if (node.next) {
            node.next.prev = node.prev;
        }
        else {
            this.tail = node.prev;
        }
        node.prev = null;
        node.next = null;
    }
}
exports.LRUCache = LRUCache;
class ListNode {
    constructor(key, value, expiresAt) {
        this.key = key;
        this.value = value;
        this.expiresAt = expiresAt;
        this.prev = null;
        this.next = null;
    }
}
