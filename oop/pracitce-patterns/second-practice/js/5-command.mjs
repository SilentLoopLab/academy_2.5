// Command: turn an action into an object with execute() and undo().
// The invoker runs commands and keeps a history, so it can undo them.

// receiver: the object that really does the work
class TextEditor {
  text = "";
}

class AddTextCommand {
  #editor;
  #value;

  constructor(editor, value) {
    this.#editor = editor;
    this.#value = value;
  }

  execute() {
    throw new Error("TODO");
  }

  undo() {
    throw new Error("TODO");
  }
}

class ClearCommand {
  #editor;
  #backup = "";

  constructor(editor) {
    this.#editor = editor;
  }

  execute() {
    throw new Error("TODO");
  }

  undo() {
    throw new Error("TODO");
  }
}

// invoker: knows only execute() and undo()
class CommandManager {
  #history = [];

  run(command) {
    throw new Error("TODO");
  }

  undo() {
    throw new Error("TODO");
  }
}

const editor = new TextEditor();
const manager = new CommandManager();

manager.run(new AddTextCommand(editor, "Hello"));
manager.run(new AddTextCommand(editor, " world"));
console.log(editor.text); // Hello world

manager.run(new ClearCommand(editor));
console.log(JSON.stringify(editor.text)); // ""

manager.undo();
console.log(editor.text); // Hello world

manager.undo();
console.log(editor.text); // Hello

// nothing left to undo after this: must not crash
manager.undo();
manager.undo();
console.log(JSON.stringify(editor.text)); // ""
