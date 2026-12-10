export {}; // makes this file a module

interface Command {
  execute(): void;
  undo(): void;
}

// receiver: given, do not change
class TextEditor {
  text = "";
}

class AddTextCommand implements Command {
  constructor(private editor: TextEditor, private value: string) {}

  execute(): void {
    throw new Error("TODO");
  }

  undo(): void {
    throw new Error("TODO");
  }
}

class ClearCommand implements Command {
  private backup = "";

  constructor(private editor: TextEditor) {}

  execute(): void {
    throw new Error("TODO");
  }

  undo(): void {
    throw new Error("TODO");
  }
}

class CommandManager {
  private history: Command[] = [];

  run(command: Command): void {
    throw new Error("TODO");
  }

  undo(): void {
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
