export {}; // makes this file a module (its names do not clash with other files)

// Task 8. Chain of Responsibility — request checks
// Each handler checks one thing. If the check fails, it returns an error.
// If it passes, it gives the request to the next handler. The end of the chain returns "OK".

interface HttpRequest {
    token?: string;
    role?: string;
    body?: { title?: string };
}

abstract class Handler {
    // TODO: private next: Handler | null

    setNext(handler: Handler): Handler {
        // TODO: remember the next handler and return it (so calls can be chained)
        throw new Error("TODO");
    }

    handle(request: HttpRequest): string {
        // TODO: pass to the next handler, or return "OK" if there is none
        throw new Error("TODO");
    }
}

class AuthHandler extends Handler {
    // TODO: no token → "401 Unauthorized", otherwise super.handle(request)
}

class RoleHandler extends Handler {
    // TODO: role is not "admin" → "403 Forbidden"
}

class ValidationHandler extends Handler {
    // TODO: no body.title → "400 Bad Request"
}

const chain = new AuthHandler();
chain.setNext(new RoleHandler()).setNext(new ValidationHandler());

console.log(chain.handle({}));                                            // 401 Unauthorized
console.log(chain.handle({ token: "t" }));                                // 403 Forbidden
console.log(chain.handle({ token: "t", role: "admin" }));                 // 400 Bad Request
console.log(chain.handle({ token: "t", role: "admin", body: { title: "Hi" } })); // OK

const onlyAuth = new AuthHandler();
console.log(onlyAuth.handle({ token: "t" }));                             // OK
