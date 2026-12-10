// Iterator: walk through a collection without knowing how it is stored.
// The collection gives an iterator object; the client only calls hasNext() / next().
// Iterator interface: hasNext() -> boolean, next() -> item

class PlaylistIterator {
  #songs;
  #index = 0;

  constructor(songs) {
    this.#songs = songs;
  }

  hasNext() {
    throw new Error("TODO");
  }

  next() {
    throw new Error("TODO");
  }
}

class ReverseIterator {
  #songs;
  #index;

  constructor(songs) {
    this.#songs = songs;
    this.#index = songs.length - 1;
  }

  hasNext() {
    throw new Error("TODO");
  }

  next() {
    throw new Error("TODO");
  }
}

class Playlist {
  #songs = [];

  add(song) {
    throw new Error("TODO");
  }

  createIterator() {
    throw new Error("TODO");
  }

  createReverseIterator() {
    throw new Error("TODO");
  }
}

const playlist = new Playlist().add("Intro").add("Song A").add("Outro");

const it = playlist.createIterator();
while (it.hasNext()) {
  console.log(it.next());
}
// Intro
// Song A
// Outro

console.log(it.hasNext()); // false

const back = playlist.createReverseIterator();
const result = [];
while (back.hasNext()) {
  result.push(back.next());
}
console.log(result); // [ 'Outro', 'Song A', 'Intro' ]

// two iterators do not disturb each other
const a = playlist.createIterator();
const b = playlist.createIterator();
a.next();
a.next();
console.log(a.next()); // Outro
console.log(b.next()); // Intro

const empty = new Playlist().createIterator();
console.log(empty.hasNext()); // false
