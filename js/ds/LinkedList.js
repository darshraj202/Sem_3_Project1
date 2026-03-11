// LinkedList - Doubly linked list

class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
        this.prev = null;
    }
}

export class LinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }

    append(data) {
        const newNode = new Node(data);

        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            newNode.prev = this.tail;
            this.tail.next = newNode;
            this.tail = newNode;
        }

        this.length++;
        return this;
    }

    prepend(data) {
        const newNode = new Node(data);

        if (!this.head) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            newNode.next = this.head;
            this.head.prev = newNode;
            this.head = newNode;
        }

        this.length++;
        return this;
    }

    insertAt(index, data) {
        if (index < 0 || index > this.length) {
            return false;
        }

        if (index === 0) {
            this.prepend(data);
            return true;
        }

        if (index === this.length) {
            this.append(data);
            return true;
        }

        const newNode = new Node(data);
        let current = this.head;
        let currentIndex = 0;

        while (currentIndex < index) {
            current = current.next;
            currentIndex++;
        }

        newNode.next = current;
        newNode.prev = current.prev;
        current.prev.next = newNode;
        current.prev = newNode;

        this.length++;
        return true;
    }

    removeAt(index) {
        if (index < 0 || index >= this.length) {
            return null;
        }

        let removedNode;

        if (index === 0) {
            removedNode = this.head;
            this.head = this.head.next;
            if (this.head) {
                this.head.prev = null;
            } else {
                this.tail = null;
            }
        } else if (index === this.length - 1) {
            removedNode = this.tail;
            this.tail = this.tail.prev;
            this.tail.next = null;
        } else {
            let current = this.head;
            let currentIndex = 0;

            while (currentIndex < index) {
                current = current.next;
                currentIndex++;
            }

            removedNode = current;
            current.prev.next = current.next;
            current.next.prev = current.prev;
        }

        this.length--;
        return removedNode.data;
    }

    get(index) {
        if (index < 0 || index >= this.length) {
            return null;
        }

        let current;
        let currentIndex;

        if (index < this.length / 2) {
            current = this.head;
            currentIndex = 0;
            while (currentIndex < index) {
                current = current.next;
                currentIndex++;
            }
        } else {
            current = this.tail;
            currentIndex = this.length - 1;
            while (currentIndex > index) {
                current = current.prev;
                currentIndex--;
            }
        }

        return current.data;
    }

    indexOf(data) {
        let current = this.head;
        let index = 0;

        while (current) {
            if (current.data === data) {
                return index;
            }
            current = current.next;
            index++;
        }

        return -1;
    }

    remove(data) {
        const index = this.indexOf(data);
        if (index === -1) {
            return false;
        }
        this.removeAt(index);
        return true;
    }

    isEmpty() {
        return this.length === 0;
    }

    size() {
        return this.length;
    }

    clear() {
        this.head = null;
        this.tail = null;
        this.length = 0;
    }

    toArray() {
        const array = [];
        let current = this.head;

        while (current) {
            array.push(current.data);
            current = current.next;
        }

        return array;
    }

    reverse() {
        let current = this.head;
        let temp = null;

        this.tail = this.head;

        while (current) {
            temp = current.prev;
            current.prev = current.next;
            current.next = temp;
            current = current.prev;
        }

        if (temp) {
            this.head = temp.prev;
        }

        return this;
    }

    toString() {
        return this.toArray().toString();
    }
}
