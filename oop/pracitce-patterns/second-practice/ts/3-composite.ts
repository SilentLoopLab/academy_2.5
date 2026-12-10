export {}; // makes this file a module

interface FileSystemItem {
    getSize(): number;
    print(indent?: string): void;
}

class File implements FileSystemItem {
    constructor(
        private name: string,
        private size: number,
    ) {
        this.name = name;
        this.size = size;
    }

    getSize(): number {
        return this.size;
    }

    print(indent = ""): void {
        console.log(`${indent}${this.name} (${this.getSize()})`);
    }
}

class Folder implements FileSystemItem {
    private children: FileSystemItem[] = [];

    constructor(private name: string) {
        this.name = name;
    }

    add(item: FileSystemItem): this {
        this.children.push(item);
        return this;
    }

    getSize(): number {
        return this.children.reduce((acc, e) => acc + e.getSize(), 0);
    }

    print(indent = ""): void {
        console.log(`${indent}${this.name}/ (${this.getSize()})`);
        for (const el of this.children) {
            el.print(indent + "  ");
        }
    }
}

const src = new Folder("src")
    .add(new File("index.ts", 120))
    .add(
        new Folder("utils")
            .add(new File("math.ts", 40))
            .add(new File("date.ts", 60)),
    );

const root = new Folder("project").add(src).add(new File("README.md", 30));

console.log(new File("a.txt", 5).getSize()); // 5
console.log(src.getSize()); // 220
console.log(root.getSize()); // 250

root.print();
// project/ (250)
//   src/ (220)
//     index.ts (120)
//     utils/ (100)
//       math.ts (40)
//       date.ts (60)
//   README.md (30)
