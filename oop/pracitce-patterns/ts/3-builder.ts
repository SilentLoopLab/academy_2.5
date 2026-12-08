export {}; // makes this file a module (its names do not clash with other files)

// Task 3. Builder — pizza
// Build the pizza step by step, then call build().
// Default size is "medium". Each method except build() returns this.

type Size = "small" | "medium" | "large";

class PizzaBuilder {
    // TODO: private fields for size and toppings

    setSize(size: Size): this {
        // TODO
        throw new Error("TODO");
    }

    addTopping(topping: string): this {
        // TODO
        throw new Error("TODO");
    }

    build(): string {
        // TODO: "medium pizza" or "large pizza with cheese, ham"
        throw new Error("TODO");
    }
}

console.log(new PizzaBuilder().build());
// medium pizza

console.log(new PizzaBuilder().setSize("large").addTopping("cheese").addTopping("ham").build());
// large pizza with cheese, ham

console.log(new PizzaBuilder().addTopping("mushrooms").build());
// medium pizza with mushrooms

// new PizzaBuilder().setSize("huge"); // compile error: "huge" is not a Size
