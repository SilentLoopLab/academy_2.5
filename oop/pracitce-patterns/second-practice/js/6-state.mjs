// State: an object changes its behaviour when its internal state changes.
// Each state is a class; the context delegates to the current state.
// Shared interface: name, next(order), cancel(order)

class NewState {
  name = "new";

  next(order) {
    throw new Error("TODO");
  }

  cancel(order) {
    throw new Error("TODO");
  }
}

class PaidState {
  name = "paid";

  next(order) {
    throw new Error("TODO");
  }

  cancel(order) {
    throw new Error("TODO");
  }
}

class ShippedState {
  name = "shipped";

  next() {
    throw new Error("TODO");
  }

  cancel() {
    throw new Error("TODO");
  }
}

class CancelledState {
  name = "cancelled";

  next() {
    throw new Error("TODO");
  }

  cancel() {
    throw new Error("TODO");
  }
}

// context: no if/else on the state name, it just delegates
class Order {
  #state = new NewState();

  setState(state) {
    this.#state = state;
  }

  get status() {
    return this.#state.name;
  }

  next() {
    throw new Error("TODO");
  }

  cancel() {
    throw new Error("TODO");
  }
}

const order = new Order();
console.log(order.status); // new
order.next();
console.log(order.status); // paid
order.next();
console.log(order.status); // shipped
order.next();              // already shipped
order.cancel();            // cannot cancel: already shipped

const other = new Order();
other.next();
other.cancel();
console.log(other.status); // cancelled
other.next();              // order is cancelled
other.cancel();            // already cancelled
