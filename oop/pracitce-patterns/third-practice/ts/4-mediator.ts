export {}; // makes this file a module

// users do not talk to each other directly; everything goes through the room
interface ChatMediator {
    join(user: User): void;
    send(from: User, text: string): void;
}

class User {
    private inbox: string[] = [];

    constructor(
        public readonly name: string,
        private room: ChatMediator,
    ) {
        room.join(this);
    }

    send(text: string): void {
        throw new Error("TODO");
    }

    receive(from: string, text: string): void {
        this.inbox.push(`${from}: ${text}`);
    }

    get messages(): string[] {
        return [...this.inbox];
    }
}

class ChatRoom implements ChatMediator {
    private users: User[] = [];

    join(user: User): void {
        throw new Error("TODO");
    }

    send(from: User, text: string): void {
        throw new Error("TODO");
    }
}

const room = new ChatRoom();
const alice = new User("Alice", room);
const bob = new User("Bob", room);
const carol = new User("Carol", room);

alice.send("hi all");
bob.send("hi Alice");

console.log(alice.messages); // [ 'Bob: hi Alice' ]
console.log(bob.messages); // [ 'Alice: hi all' ]
console.log(carol.messages); // [ 'Alice: hi all', 'Bob: hi Alice' ]
