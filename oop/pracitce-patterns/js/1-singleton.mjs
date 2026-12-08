// Task 1. Singleton — Logger
// Only one Logger may exist in the whole app.

class Logger {
    // TODO: private static field for the single instance
    // TODO: private field for the log messages

    constructor() {
        // TODO: throw if an instance already exists
    }

    static getInstance() {
        // TODO: create the instance once, then always return it
    }

    log(message) {
        // TODO
    }

    get count() {
        // TODO
    }

    history() {
        // TODO: return a copy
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
