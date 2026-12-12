export {}; // makes this file a module, so names don't clash with other files

interface Button {
  render(): string;
}

interface Checkbox {
  render(): string;
}

// one factory creates a whole family of objects that fit together
interface UIFactory {
  createButton(): Button;
  createCheckbox(): Checkbox;
}

class LightButton implements Button {
  render(): string {
    return "light button";
  }
}

class LightCheckbox implements Checkbox {
  render(): string {
    return "light checkbox";
  }
}

class DarkButton implements Button {
  render(): string {
    return "dark button";
  }
}

class DarkCheckbox implements Checkbox {
  render(): string {
    return "dark checkbox";
  }
}

class LightFactory implements UIFactory {
  createButton(): Button {
    throw new Error("TODO");
  }

  createCheckbox(): Checkbox {
    throw new Error("TODO");
  }
}

class DarkFactory implements UIFactory {
  createButton(): Button {
    throw new Error("TODO");
  }

  createCheckbox(): Checkbox {
    throw new Error("TODO");
  }
}

// the client knows only the interfaces
function renderForm(factory: UIFactory): string[] {
  throw new Error("TODO");
}

console.log(renderForm(new LightFactory())); // [ 'light button', 'light checkbox' ]
console.log(renderForm(new DarkFactory()));  // [ 'dark button', 'dark checkbox' ]

const theme: string = "dark";
const factory: UIFactory = theme === "dark" ? new DarkFactory() : new LightFactory();
console.log(factory.createButton().render()); // dark button
