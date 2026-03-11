// Queue - FIFO data structure

export class Queue {
    constructor() {
        this.items = [];
    }

    enqueue(element) {
        this.items.push(element);
        return this.items.length;
    }

    dequeue() {
        if (this.isEmpty()) {
            return undefined;
        }
        return this.items.shift();
    }

    front() {
        if (this.isEmpty()) {
            return undefined;
        }
        return this.items[0];
    }

    rear() {
        if (this.isEmpty()) {
            return undefined;
        }
        return this.items[this.items.length - 1];
    }

    isEmpty() {
        return this.items.length === 0;
    }

    size() {
        return this.items.length;
    }

    clear() {
        this.items = [];
    }

    toArray() {
        return [...this.items];
    }

    toString() {
        return this.items.toString();
    }

    contains(element) {
        return this.items.includes(element);
    }
}
