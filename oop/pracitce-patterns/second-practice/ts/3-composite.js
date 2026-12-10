class File {
    name;
    size;
    constructor(name, size) {
        this.name = name;
        this.size = size;
        this.name = name;
        this.size = size;
    }
    getSize() {
        return this.size;
    }
    print(indent = "") {
        console.log(`${indent}${this.name} (${this.getSize()})`);
    }
}
class Folder {
    name;
    children = [];
    constructor(name) {
        this.name = name;
        this.name = name;
    }
    add(item) {
        this.children.push(item);
        return this;
    }
    getSize() {
        return this.children.reduce((acc, e) => acc + e.getSize(), 0);
    }
    print(indent = "") {
        console.log(`${indent}${this.name}/ (${this.getSize()})`);
        for (const el of this.children) {
            el.print(indent + "  ");
        }
    }
}
const src = new Folder("src")
    .add(new File("index.ts", 120))
    .add(new Folder("utils")
    .add(new File("math.ts", 40))
    .add(new File("date.ts", 60)));
const root = new Folder("project").add(src).add(new File("README.md", 30));
console.log(new File("a.txt", 5).getSize()); // 5
console.log(src.getSize()); // 220
console.log(root.getSize()); // 250
root.print();
export {};
// project/ (250)
//   src/ (220)
//     index.ts (120)
//     utils/ (100)
//       math.ts (40)
//       date.ts (60)
//   README.md (30)
