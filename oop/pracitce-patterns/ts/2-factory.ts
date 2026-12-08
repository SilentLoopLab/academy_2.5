export {}; // makes this file a module (its names do not clash with other files)

// Task 2. Factory — notifications
// The caller asks for a type, the factory decides which class to create.

interface Notifier {
    send(text: string): string;
}

type NotificationType = "email" | "sms" | "push";

class EmailNotification implements Notifier {
    // TODO: constructor(to), send(text) → "Email to <to>: <text>"
}

class SmsNotification implements Notifier {
    // TODO: "SMS to <to>: <text>"
}

class PushNotification implements Notifier {
    // TODO: "Push to <to>: <text>"
}

class NotificationFactory {
    static create(type: NotificationType, to: string): Notifier {
        // TODO: return the right object for each type
        throw new Error("TODO");
    }
}

const n1 = NotificationFactory.create("email", "ann@mail.com");
const n2 = NotificationFactory.create("sms", "+37499000000");
const n3 = NotificationFactory.create("push", "device-42");

console.log(n1.send("Welcome!"));          // Email to ann@mail.com: Welcome!
console.log(n2.send("Your code is 1234")); // SMS to +37499000000: Your code is 1234
console.log(n3.send("New message"));       // Push to device-42: New message
console.log(n1 instanceof EmailNotification); // true

// NotificationFactory.create("fax", "123"); // compile error: "fax" is not a NotificationType
