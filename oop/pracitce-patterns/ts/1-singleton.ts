export {}; // makes this file a module (its names do not clash with other files)

// Task 1. Singleton — Logger
// Only one Logger may exist in the whole app.
// Use a private constructor so nobody can call new Logger().

class Logger {
    // TODO: private static field for the single instance
    // TODO: private field for the log messages (string[])

    // TODO: private constructor

    static getInstance(): Logger {
        // TODO: create the instance once, then always return it
        throw new Error("TODO");
    }

    log(message: string): void {
        // TODO
        throw new Error("TODO");
    }

    get count(): number {
        // TODO
        throw new Error("TODO");
    }

    history(): string[] {
        // TODO: return a copy
        throw new Error("TODO");
    }
}

const a = Logger.getInstance();
const b = Logger.getInstance();

console.log(a === b);          // true

a.log("app started");
b.log("user logged in");
console.log(a.count);          // 2
console.log(b.history());      // [ 'app started', 'user logged in' ]

// const c = new Logger();     // compile error: Constructor of class 'Logger' is private
