export {}; // makes this file a module (its names do not clash with other files)

// Task 7. Observer — store
// Listeners subscribe to the store and are called after every setState.

type Listener<T> = (state: T) => void;

class Store<T extends object> {
    // TODO: private listeners: Listener<T>[]

    constructor(private state: T) {}

    getState(): T {
        // TODO
        throw new Error("TODO");
    }

    subscribe(listener: Listener<T>): () => void {
        // TODO: add the listener and return an unsubscribe function
        throw new Error("TODO");
    }

    setState(patch: Partial<T>): void {
        // TODO: merge patch into state, then call every listener with the new state
        throw new Error("TODO");
    }
}

const store = new Store({ count: 0, user: "guest" });

const unsubA = store.subscribe((s) => console.log("A sees count", s.count));
store.subscribe((s) => console.log("B sees user", s.user));

store.setState({ count: 1 });
// A sees count 1
// B sees user guest

unsubA();
store.setState({ user: "ann" });
// B sees user ann

console.log(store.getState()); // { count: 1, user: 'ann' }

// store.setState({ count: "ten" }); // compile error: string is not a number
