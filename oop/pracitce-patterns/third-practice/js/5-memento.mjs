// Memento: save a snapshot of an object's state and restore it later,
// without exposing the object's private fields.

// memento: a frozen snapshot, nobody can change it
class EditorMemento {
  constructor(content, cursor) {
    this.content = content;
    this.cursor = cursor;
    Object.freeze(this);
  }
}

// originator: the object whose state we save
class Editor {
  #content = "";
  #cursor = 0;

  type(text) {
    this.#content += text;
    this.#cursor = this.#content.length;
  }

  save() {
    throw new Error("TODO");
  }

  restore(memento) {
    throw new Error("TODO");
  }

  show() {
    return `"${this.#content}" cursor=${this.#cursor}`;
  }
}

// caretaker: keeps snapshots, never looks inside them
class History {
  #stack = [];

  push(memento) {
    throw new Error("TODO");
  }

  pop() {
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

editor.restore(history.pop());
console.log(editor.show()); // "Hello world" cursor=11

editor.restore(history.pop());
console.log(editor.show()); // "Hello" cursor=5

console.log(history.pop()); // undefined

const snapshot = editor.save();
try {
  snapshot.content = "hack";
} catch (e) {
  console.log(e.constructor.name); // TypeError
}
