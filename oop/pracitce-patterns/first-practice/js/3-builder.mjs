// Task 3. Builder — pizza
// Build the pizza step by step, then call build().
// Default size is "medium". Each method except build() returns this.

class PizzaBuilder {
    // TODO: private fields for size and toppings

    setSize(size) {
        // TODO
    }

    addTopping(topping) {
        // TODO
    }

    build() {
        // TODO: "medium pizza" or "large pizza with cheese, ham"
    }
}

console.log(new PizzaBuilder().build());
// medium pizza

console.log(new PizzaBuilder().setSize("large").addTopping("cheese").addTopping("ham").build());
// large pizza with cheese, ham

console.log(new PizzaBuilder().addTopping("mushrooms").build());
// medium pizza with mushrooms
