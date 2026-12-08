// Task 7. Observer — store
// Listeners subscribe to the store and are called after every setState.

class Store {
    // TODO: private fields for state and listeners

    constructor(initial) {
        // TODO
    }

    getState() {
        // TODO
    }

    subscribe(listener) {
        // TODO: add the listener and return an unsubscribe function
    }

    setState(patch) {
        // TODO: merge patch into state, then call every listener with the new state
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
