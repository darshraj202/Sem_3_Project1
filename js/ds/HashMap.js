// HashMap - Custom hash table with O(1) lookup

export class HashMap {
    constructor(initialCapacity = 16) {
        this.buckets = new Array(initialCapacity);
        this.size = 0;
        this.capacity = initialCapacity;
        this.loadFactorThreshold = 0.75;
    }

    _hash(key) {
        let hash = 0;
        for (let i = 0; i < key.length; i++) {
            hash = (hash << 5) - hash + key.charCodeAt(i);
            hash = hash & hash;
        }
        return Math.abs(hash) % this.capacity;
    }

    _resize() {
        const oldBuckets = this.buckets;
        this.capacity *= 2;
        this.buckets = new Array(this.capacity);
        this.size = 0;

        for (const bucket of oldBuckets) {
            if (bucket) {
                for (const [key, value] of bucket) {
                    this.set(key, value);
                }
            }
        }
    }

    set(key, value) {
        const index = this._hash(key);

        if (!this.buckets[index]) {
            this.buckets[index] = [];
        }

        const bucket = this.buckets[index];
        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i][0] === key) {
                bucket[i][1] = value;
                return this;
            }
        }

        bucket.push([key, value]);
        this.size++;

        if (this.size / this.capacity > this.loadFactorThreshold) {
            this._resize();
        }

        return this;
    }

    get(key) {
        const index = this._hash(key);
        const bucket = this.buckets[index];

        if (!bucket) return undefined;

        for (const [k, v] of bucket) {
            if (k === key) return v;
        }

        return undefined;
    }

    has(key) {
        return this.get(key) !== undefined;
    }

    delete(key) {
        const index = this._hash(key);
        const bucket = this.buckets[index];

        if (!bucket) return false;

        for (let i = 0; i < bucket.length; i++) {
            if (bucket[i][0] === key) {
                bucket.splice(i, 1);
                this.size--;
                return true;
            }
        }

        return false;
    }

    keys() {
        const keys = [];
        for (const bucket of this.buckets) {
            if (bucket) {
                for (const [key] of bucket) {
                    keys.push(key);
                }
            }
        }
        return keys;
    }

    values() {
        const values = [];
        for (const bucket of this.buckets) {
            if (bucket) {
                for (const [, value] of bucket) {
                    values.push(value);
                }
            }
        }
        return values;
    }

    entries() {
        const entries = [];
        for (const bucket of this.buckets) {
            if (bucket) {
                for (const entry of bucket) {
                    entries.push(entry);
                }
            }
        }
        return entries;
    }

    clear() {
        this.buckets = new Array(this.capacity);
        this.size = 0;
    }

    getSize() {
        return this.size;
    }

    forEach(callback) {
        for (const bucket of this.buckets) {
            if (bucket) {
                for (const [key, value] of bucket) {
                    callback(value, key, this);
                }
            }
        }
    }
}
