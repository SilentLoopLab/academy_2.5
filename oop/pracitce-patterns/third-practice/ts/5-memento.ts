export {}; // makes this file a module

// memento: a saved snapshot; nobody can change it
class EditorMemento {
  constructor(public readonly content: string, public readonly cursor: number) {}
}

// originator: the object whose state we save
class Editor {
  private content = "";
  private cursor = 0;

  type(text: string): void {
    this.content += text;
    this.cursor = this.content.length;
  }

  save(): EditorMemento {
    throw new Error("TODO");
  }

  restore(memento: EditorMemento): void {
    throw new Error("TODO");
  }

  show(): string {
    return `"${this.content}" cursor=${this.cursor}`;
  }
}

// caretaker: keeps snapshots, never looks inside them
class History {
  private stack: EditorMemento[] = [];

  push(memento: EditorMemento): void {
    throw new Error("TODO");
  }

  pop(): EditorMemento | undefined {
    throw new Error("TODO");
  }
}

const editor = new Editor();
const history = new History();

editor.type("Hello");
history.push(editor.save());

editor.type(" world");
history.push(editor.save());

editor.type("!!!");
console.log(editor.show()); // "Hello world!!!" cursor=14

editor.restore(history.pop()!);
console.log(editor.show()); // "Hello world" cursor=11

editor.restore(history.pop()!);
console.log(editor.show()); // "Hello" cursor=5

console.log(history.pop()); // undefined

// const m = editor.save(); m.content = "hack"; // compile error: content is readonly
