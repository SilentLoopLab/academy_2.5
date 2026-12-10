// a third-party class: do not change it
class OldLogger {
    writeLine(level, text) {
        console.log(`[${level}] ${text}`);
    }
}
class OldLoggerAdapter {
    old;
    constructor(old) {
        this.old = old;
        this.old = old;
    }
    log(message) {
        this.old.writeLine('INFO', message);
    }
}
function runApp(logger) {
    logger.log("app started");
    logger.log("user logged in");
}
runApp(new OldLoggerAdapter(new OldLogger()));
export {};
// [INFO] app started
// [INFO] user logged in
