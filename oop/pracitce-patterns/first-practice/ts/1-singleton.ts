export {}; // makes this file a module (its names do not clash with other files)

class Logger {
    private static instance: Logger | null;
    private logs: string[] = [];
    private constructor() {}

    static getInstance(): Logger {
        if (!this.instance) this.instance = new Logger();
        return this.instance;
    }

    log(message: string): void {
        this.logs.push(message);
    }

    get count(): number {
        return this.logs.length;
    }

    history(): string[] {
        return [...this.logs];
    }
}

const a = Logger.getInstance();
const b = Logger.getInstance();

console.log(a === b); // true

a.log("app started");
b.log("user logged in");
console.log(a.count); // 2
console.log(b.history()); // [ 'app started', 'user logged in' ]

// const c = new Logger();     
// // compile error: Constructor of class 'Logger' is private
