// PriorityQueue - Min/Max heap implementation

export class PriorityQueue {
    constructor(isMinHeap = true, compareFn = null) {
        this.heap = [];
        this.isMinHeap = isMinHeap;
        this.compareFn = compareFn;
    }

    _compare(a, b) {
        if (this.compareFn) {
            const result = this.compareFn(a, b);
            return this.isMinHeap ? result < 0 : result > 0;
        }

        const priorityA = typeof a === 'object' && a.priority !== undefined ? a.priority : a;
        const priorityB = typeof b === 'object' && b.priority !== undefined ? b.priority : b;

        return this.isMinHeap ? priorityA < priorityB : priorityA > priorityB;
    }

    _parent(index) {
        return Math.floor((index - 1) / 2);
    }

    _leftChild(index) {
        return 2 * index + 1;
    }

    _rightChild(index) {
        return 2 * index + 2;
    }

    _swap(i, j) {
        [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
    }

    _bubbleUp(index) {
        while (index > 0) {
            const parentIndex = this._parent(index);
            if (this._compare(this.heap[index], this.heap[parentIndex])) {
                this._swap(index, parentIndex);
                index = parentIndex;
            } else {
                break;
            }
        }
    }

    _bubbleDown(index) {
        while (true) {
            let targetIndex = index;
            const leftIndex = this._leftChild(index);
            const rightIndex = this._rightChild(index);

            if (leftIndex < this.heap.length &&
                this._compare(this.heap[leftIndex], this.heap[targetIndex])) {
                targetIndex = leftIndex;
            }

            if (rightIndex < this.heap.length &&
                this._compare(this.heap[rightIndex], this.heap[targetIndex])) {
                targetIndex = rightIndex;
            }

            if (targetIndex !== index) {
                this._swap(index, targetIndex);
                index = targetIndex;
            } else {
                break;
            }
        }
    }

    insert(element) {
        this.heap.push(element);
        this._bubbleUp(this.heap.length - 1);
        return this;
    }

    enqueue(element) {
        return this.insert(element);
    }

    extract() {
        if (this.isEmpty()) {
            return undefined;
        }

        if (this.heap.length === 1) {
            return this.heap.pop();
        }

        const root = this.heap[0];
        this.heap[0] = this.heap.pop();
        this._bubbleDown(0);

        return root;
    }

    dequeue() {
        return this.extract();
    }

    extractMin() {
        if (!this.isMinHeap) {
            throw new Error('extractMin() can only be called on min heap');
        }
        return this.extract();
    }

    extractMax() {
        if (this.isMinHeap) {
            throw new Error('extractMax() can only be called on max heap');
        }
        return this.extract();
    }

    peek() {
        return this.isEmpty() ? undefined : this.heap[0];
    }

    isEmpty() {
        return this.heap.length === 0;
    }

    size() {
        return this.heap.length;
    }

    clear() {
        this.heap = [];
    }

    toArray() {
        return [...this.heap];
    }

    toSortedArray() {
        const sorted = [];
        const tempHeap = [...this.heap];

        while (!this.isEmpty()) {
            sorted.push(this.extract());
        }

        this.heap = tempHeap;
        return sorted;
    }

    heapify(array) {
        this.heap = [...array];

        for (let i = Math.floor(this.heap.length / 2) - 1; i >= 0; i--) {
            this._bubbleDown(i);
        }

        return this;
    }
}
