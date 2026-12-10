class Logger {
    static #instance = null;
    #logs = [];

    constructor() {
        if (Logger.#instance) {
            throw new Error("Use Logger.getInstance()");
        }
    }

    static getInstance() {
        if (!Logger.#instance) Logger.#instance = new Logger();
        return Logger.#instance;
    }

    log(message) {
        this.#logs.push(message);
    }

    get count() {
        return this.#logs.length;
    }

    history() {
        return this.#logs.slice();
    }
}

const a = Logger.getInstance();
const b = Logger.getInstance();

console.log(a === b);          // true

a.log("app started");
b.log("user logged in");
console.log(a.count);          // 2
console.log(b.history());      // [ 'app started', 'user logged in' ]

try {
    new Logger();
} catch (e) {
    console.log(e.message);    // Use Logger.getInstance()
}