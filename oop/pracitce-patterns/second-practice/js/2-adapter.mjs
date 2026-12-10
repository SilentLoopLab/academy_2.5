// Adapter: our code expects one interface, a library gives another.
// The adapter wraps the library object and translates the calls.

// what our app expects: an object with log(message)

// a "third-party" class with a different API (we can't change it)
class OldLogger {
  writeLine(level, text) {
    console.log(`[${level}] ${text}`);
  }
}

// adapter: has log(), holds the old object inside
class OldLoggerAdapter {
  #old;

  constructor(old) {
    this.#old = old;
  }

  log(message) {
    throw new Error("TODO");
  }
}

function runApp(logger) {
  logger.log("app started");
  logger.log("user logged in");
}

runApp(new OldLoggerAdapter(new OldLogger()));
// [INFO] app started
// [INFO] user logged in

// runApp(new OldLogger()); // TypeError: logger.log is not a function
