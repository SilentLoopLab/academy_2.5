export {}; // makes this file a module

interface OrderState {
  readonly name: string;
  next(order: Order): void;
  cancel(order: Order): void;
}

class NewState implements OrderState {
  readonly name = "new";

  next(order: Order): void {
    throw new Error("TODO");
  }

  cancel(order: Order): void {
    throw new Error("TODO");
  }
}

class PaidState implements OrderState {
  readonly name = "paid";

  next(order: Order): void {
    throw new Error("TODO");
  }

  cancel(order: Order): void {
    throw new Error("TODO");
  }
}

class ShippedState implements OrderState {
  readonly name = "shipped";

  next(): void {
    throw new Error("TODO");
  }

  cancel(): void {
    throw new Error("TODO");
  }
}

class CancelledState implements OrderState {
  readonly name = "cancelled";

  next(): void {
    throw new Error("TODO");
  }

  cancel(): void {
    throw new Error("TODO");
  }
}

class Order {
  private state: OrderState = new NewState();

  setState(state: OrderState): void {
    this.state = state;
  }

  get status(): string {
    return this.state.name;
  }

  next(): void {
    throw new Error("TODO");
  }

  cancel(): void {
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
