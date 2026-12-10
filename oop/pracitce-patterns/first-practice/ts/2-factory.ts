export {}; // makes this file a module (its names do not clash with other files)

// Task 2. Factory — notifications
// The caller asks for a type, the factory decides which class to create.

interface Notifier {
    send(text: string): string;
}

// type NotificationType = "email" | "sms" | "push";

enum NotificationType {
    EMAIL = 'email',
    SMS = 'sms',
    PUSH = 'push'
}
class EmailNotification implements Notifier {
    private to: string;
    constructor (to: string) {
        this.to = to
    }
    send(message: string) {
        return `Email to ${this.to}: ${message}`;
    }
}

class SmsNotification implements Notifier {
    private to: string;
    constructor (to: string) {
        this.to = to
    }
    send(message: string) {
        return `Sms to ${this.to}: ${message}`;
    }
}

class PushNotification implements Notifier {
    private to: string;
    constructor (to: string) {
        this.to = to
    }
    send(message: string) {
        return `Push to ${this.to}: ${message}`;
    }
}

const NotificationsHandler = {
    [NotificationType.EMAIL]: EmailNotification,
    [NotificationType.SMS]: SmsNotification,
    [NotificationType.PUSH]: PushNotification,
}
class NotificationFactory {
    static create(type: NotificationType, to: string): Notifier {
        const newClass = NotificationsHandler[type];
        if (!newClass) throw new Error();
        return new newClass(to);
    }
}

const n1 = NotificationFactory.create(NotificationType.EMAIL, "ann@mail.com");
const n2 = NotificationFactory.create(NotificationType.SMS, "+37499000000");
const n3 = NotificationFactory.create(NotificationType.PUSH, "device-42");

console.log(n1.send("Welcome!"));          // Email to ann@mail.com: Welcome!
console.log(n2.send("Your code is 1234")); // SMS to +37499000000: Your code is 1234
console.log(n3.send("New message"));       // Push to device-42: New message
console.log(n1 instanceof EmailNotification); // true

// NotificationFactory.create("fax", "123"); // compile error: "fax" is not a NotificationType
