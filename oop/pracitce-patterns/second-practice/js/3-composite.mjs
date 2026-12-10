// Composite: a tree where a single item and a group of items
// have the same interface, so the client treats them the same way.
// Shared interface: getSize(), print(indent)

// leaf
class File {
  #name;
  #size;

  constructor(name, size) {
    this.#name = name;
    this.#size = size;
  }

  getSize() {
    throw new Error("TODO");
  }

  print(indent = "") {
    throw new Error("TODO");
  }
}

// composite: holds children with the same interface
class Folder {
  #name;
  #children = [];

  constructor(name) {
    this.#name = name;
  }

  add(item) {
    throw new Error("TODO");
  }

  getSize() {
    throw new Error("TODO");
  }

  print(indent = "") {
    throw new Error("TODO");
  }
}

const src = new Folder("src")
  .add(new File("index.ts", 120))
  .add(new Folder("utils").add(new File("math.ts", 40)).add(new File("date.ts", 60)));

const root = new Folder("project").add(src).add(new File("README.md", 30));

console.log(new File("a.txt", 5).getSize()); // 5
console.log(src.getSize());                  // 220
console.log(root.getSize());                 // 250

root.print();
// project/ (250)
//   src/ (220)
//     index.ts (120)
//     utils/ (100)
//       math.ts (40)
//       date.ts (60)
//   README.md (30)
