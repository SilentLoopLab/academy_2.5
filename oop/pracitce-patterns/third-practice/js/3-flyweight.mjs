// Flyweight: many objects share one copy of the data that is the same for all of them.

// shared, unchanging part (flyweight)
class TreeType {
  constructor(name, color) {
    this.name = name;
    this.color = color;
    Object.freeze(this);
  }

  draw(x, y) {
    return `${this.color} ${this.name} at (${x}, ${y})`;
  }
}

// factory: gives the same TreeType object for the same name + color
class TreeTypeFactory {
  #types = new Map();

  getType(name, color) {
    throw new Error("TODO");
  }

  get count() {
    throw new Error("TODO");
  }
}

// unique part: only coordinates + a link to the shared type
class Tree {
  #x;
  #y;
  #type;

  constructor(x, y, type) {
    this.#x = x;
    this.#y = y;
    this.#type = type;
  }

  draw() {
    throw new Error("TODO");
  }
}

class Forest {
  #trees = [];
  #factory = new TreeTypeFactory();

  plant(x, y, name, color) {
    throw new Error("TODO");
  }

  draw() {
    throw new Error("TODO");
  }

  get treeCount() {
    throw new Error("TODO");
  }

  get typeCount() {
    throw new Error("TODO");
  }
}

const forest = new Forest();
forest.plant(1, 1, "oak", "green");
forest.plant(2, 5, "oak", "green");
forest.plant(4, 2, "pine", "dark");
forest.plant(7, 3, "oak", "green");
forest.plant(9, 9, "pine", "dark");

console.log(forest.draw());
// [
//   'green oak at (1, 1)',
//   'green oak at (2, 5)',
//   'dark pine at (4, 2)',
//   'green oak at (7, 3)',
//   'dark pine at (9, 9)'
// ]
console.log(forest.treeCount); // 5
console.log(forest.typeCount); // 2

const factory = new TreeTypeFactory();
console.log(factory.getType("oak", "green") === factory.getType("oak", "green")); // true
