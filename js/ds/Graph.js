// Graph - Adjacency list implementation

export class Graph {
    constructor(isDirected = false) {
        this.adjacencyList = new Map();
        this.isDirected = isDirected;
    }

    addVertex(vertex) {
        if (!this.adjacencyList.has(vertex)) {
            this.adjacencyList.set(vertex, []);
        }
        return this;
    }

    removeVertex(vertex) {
        if (!this.adjacencyList.has(vertex)) {
            return false;
        }

        for (const [v, edges] of this.adjacencyList) {
            this.adjacencyList.set(
                v,
                edges.filter(edge => edge.vertex !== vertex)
            );
        }

        this.adjacencyList.delete(vertex);
        return true;
    }

    addEdge(vertex1, vertex2, weight = 1) {
        this.addVertex(vertex1);
        this.addVertex(vertex2);

        this.adjacencyList.get(vertex1).push({ vertex: vertex2, weight });

        if (!this.isDirected) {
            this.adjacencyList.get(vertex2).push({ vertex: vertex1, weight });
        }

        return this;
    }

    removeEdge(vertex1, vertex2) {
        if (!this.adjacencyList.has(vertex1) || !this.adjacencyList.has(vertex2)) {
            return false;
        }

        this.adjacencyList.set(
            vertex1,
            this.adjacencyList.get(vertex1).filter(edge => edge.vertex !== vertex2)
        );

        if (!this.isDirected) {
            this.adjacencyList.set(
                vertex2,
                this.adjacencyList.get(vertex2).filter(edge => edge.vertex !== vertex1)
            );
        }

        return true;
    }

    getNeighbors(vertex) {
        return this.adjacencyList.has(vertex) ? this.adjacencyList.get(vertex) : [];
    }

    hasEdge(vertex1, vertex2) {
        if (!this.adjacencyList.has(vertex1)) {
            return false;
        }

        return this.adjacencyList.get(vertex1).some(edge => edge.vertex === vertex2);
    }

    getEdgeWeight(vertex1, vertex2) {
        if (!this.adjacencyList.has(vertex1)) {
            return null;
        }

        const edge = this.adjacencyList.get(vertex1).find(e => e.vertex === vertex2);
        return edge ? edge.weight : null;
    }

    getVertices() {
        return Array.from(this.adjacencyList.keys());
    }

    getVertexCount() {
        return this.adjacencyList.size;
    }

    getEdgeCount() {
        let count = 0;
        for (const edges of this.adjacencyList.values()) {
            count += edges.length;
        }
        return this.isDirected ? count : count / 2;
    }

    dfs(startVertex, callback = null) {
        if (!this.adjacencyList.has(startVertex)) {
            return [];
        }

        const visited = new Set();
        const result = [];

        const dfsHelper = (vertex) => {
            visited.add(vertex);
            result.push(vertex);

            if (callback) {
                callback(vertex);
            }

            const neighbors = this.getNeighbors(vertex);
            for (const { vertex: neighbor } of neighbors) {
                if (!visited.has(neighbor)) {
                    dfsHelper(neighbor);
                }
            }
        };

        dfsHelper(startVertex);
        return result;
    }

    bfs(startVertex, callback = null) {
        if (!this.adjacencyList.has(startVertex)) {
            return [];
        }

        const visited = new Set();
        const queue = [startVertex];
        const result = [];

        visited.add(startVertex);

        while (queue.length > 0) {
            const vertex = queue.shift();
            result.push(vertex);

            if (callback) {
                callback(vertex);
            }

            const neighbors = this.getNeighbors(vertex);
            for (const { vertex: neighbor } of neighbors) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                }
            }
        }

        return result;
    }

    hasVertex(vertex) {
        return this.adjacencyList.has(vertex);
    }

    clear() {
        this.adjacencyList.clear();
    }

    toString() {
        let result = '';
        for (const [vertex, edges] of this.adjacencyList) {
            const edgeStr = edges.map(e => `${e.vertex}(${e.weight})`).join(', ');
            result += `${vertex} -> ${edgeStr}\n`;
        }
        return result;
    }

    toObject() {
        const obj = {
            isDirected: this.isDirected,
            vertices: {},
        };

        for (const [vertex, edges] of this.adjacencyList) {
            obj.vertices[vertex] = edges;
        }

        return obj;
    }

    static fromObject(obj) {
        const graph = new Graph(obj.isDirected);

        for (const [vertex, edges] of Object.entries(obj.vertices)) {
            graph.addVertex(vertex);
            for (const edge of edges) {
                if (obj.isDirected || vertex <= edge.vertex) {
                    graph.addEdge(vertex, edge.vertex, edge.weight);
                }
            }
        }

        return graph;
    }
}
