// Flyweight: many places use one shared object instead of creating a copy each time.

// flyweight: one shared object per icon name
class Icon {
  constructor(name) {
    this.name = name;
    Object.freeze(this);
  }

  draw(x) {
    return `${this.name} at ${x}`;
  }
}

// factory: creates an icon only the first time, then returns the same object
class IconFactory {
  #icons = new Map();

  get(name) {
    throw new Error("TODO");
  }

  get count() {
    throw new Error("TODO");
  }
}

const factory = new IconFactory();

const a = factory.get("star");
const b = factory.get("star");
const c = factory.get("heart");

console.log(a === b);       // true
console.log(a === c);       // false
console.log(factory.count); // 2

// 5 icons on the page, but only 2 objects in memory
const page = ["star", "heart", "star", "star", "heart"].map((name) => factory.get(name));
console.log(page.length);   // 5
console.log(factory.count); // 2

console.log(page.map((icon, i) => icon.draw(i * 10)).join(", "));
// star at 0, heart at 10, star at 20, star at 30, heart at 40
