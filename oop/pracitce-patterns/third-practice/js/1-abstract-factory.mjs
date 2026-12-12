// Abstract Factory: one factory creates a whole family of objects that fit together.
// Factory interface: createButton(), createCheckbox()
// Product interface: render() -> string

class LightButton {
  render() {
    return "light button";
  }
}

class LightCheckbox {
  render() {
    return "light checkbox";
  }
}

class DarkButton {
  render() {
    return "dark button";
  }
}

class DarkCheckbox {
  render() {
    return "dark checkbox";
  }
}

class LightFactory {
  createButton() {
    throw new Error("TODO");
  }

  createCheckbox() {
    throw new Error("TODO");
  }
}

class DarkFactory {
  createButton() {
    throw new Error("TODO");
  }

  createCheckbox() {
    throw new Error("TODO");
  }
}

// the client knows only createButton / createCheckbox / render
function renderForm(factory) {
  throw new Error("TODO");
}

console.log(renderForm(new LightFactory())); // [ 'light button', 'light checkbox' ]
console.log(renderForm(new DarkFactory()));  // [ 'dark button', 'dark checkbox' ]

const theme = "dark";
const factory = theme === "dark" ? new DarkFactory() : new LightFactory();
console.log(factory.createButton().render()); // dark button
