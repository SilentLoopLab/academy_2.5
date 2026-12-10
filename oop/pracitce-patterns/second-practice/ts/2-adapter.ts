export {}; // makes this file a module

// what our app expects
interface Logger {
  log(message: string): void;
}

// a third-party class: do not change it
class OldLogger {
  writeLine(level: string, text: string): void {
    console.log(`[${level}] ${text}`);
  }
}

class OldLoggerAdapter implements Logger {
  constructor(private old: OldLogger) {}

  log(message: string): void {
    throw new Error("TODO");
  }
}

function runApp(logger: Logger): void {
  logger.log("app started");
  logger.log("user logged in");
}

runApp(new OldLoggerAdapter(new OldLogger()));
// [INFO] app started
// [INFO] user logged in
