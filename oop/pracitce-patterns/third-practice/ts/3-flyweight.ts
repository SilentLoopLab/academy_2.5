export {}; // makes this file a module

// shared, unchanging part (flyweight)
class TreeType {
  constructor(public readonly name: string, public readonly color: string) {}

  draw(x: number, y: number): string {
    return `${this.color} ${this.name} at (${x}, ${y})`;
  }
}

// factory: gives the same TreeType object for the same name + color
class TreeTypeFactory {
  private types = new Map<string, TreeType>();

  getType(name: string, color: string): TreeType {
    throw new Error("TODO");
  }

  get count(): number {
    throw new Error("TODO");
  }
}

// unique part: only coordinates + a link to the shared type
class Tree {
  constructor(private x: number, private y: number, private type: TreeType) {}

  draw(): string {
    throw new Error("TODO");
  }
}

class Forest {
  private trees: Tree[] = [];
  private factory = new TreeTypeFactory();

  plant(x: number, y: number, name: string, color: string): void {
    throw new Error("TODO");
  }

  draw(): string[] {
    throw new Error("TODO");
  }

  get treeCount(): number {
    throw new Error("TODO");
  }

  get typeCount(): number {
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
