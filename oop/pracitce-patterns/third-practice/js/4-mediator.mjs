// Mediator: objects do not talk to each other directly; everything goes through one mediator.
// Mediator interface: join(user), send(from, text)

class User {
  #inbox = [];
  #room;

  constructor(name, room) {
    this.name = name;
    this.#room = room;
    room.join(this);
  }

  send(text) {
    throw new Error("TODO");
  }

  receive(from, text) {
    this.#inbox.push(`${from}: ${text}`);
  }

  get messages() {
    return [...this.#inbox];
  }
}

class ChatRoom {
  #users = [];

  join(user) {
    throw new Error("TODO");
  }

  send(from, text) {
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
console.log(bob.messages);   // [ 'Alice: hi all' ]
console.log(carol.messages); // [ 'Alice: hi all', 'Bob: hi Alice' ]
