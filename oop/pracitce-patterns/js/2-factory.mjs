// Task 2. Factory — notifications
// The caller asks for a type, the factory decides which class to create.

class EmailNotification {
    // TODO: constructor(to), send(text)
}

class SmsNotification {
    // TODO
}

class PushNotification {
    // TODO
}

class NotificationFactory {
    static create(type, to) {
        // TODO: return the right object, throw for an unknown type
    }
}

const n1 = NotificationFactory.create("email", "ann@mail.com");
const n2 = NotificationFactory.create("sms", "+37499000000");
const n3 = NotificationFactory.create("push", "device-42");

console.log(n1.send("Welcome!"));          // Email to ann@mail.com: Welcome!
console.log(n2.send("Your code is 1234")); // SMS to +37499000000: Your code is 1234
console.log(n3.send("New message"));       // Push to device-42: New message
console.log(n1 instanceof EmailNotification); // true

try {
    NotificationFactory.create("fax", "123");
} catch (e) {
    console.log(e.message);                // Unknown notification type: fax
}
