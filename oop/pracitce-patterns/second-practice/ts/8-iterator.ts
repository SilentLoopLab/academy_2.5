export {}; // makes this file a module

interface MyIterator<T> {
  hasNext(): boolean;
  next(): T;
}

interface Collection<T> {
  createIterator(): MyIterator<T>;
}

class PlaylistIterator implements MyIterator<string> {
  private index = 0;

  constructor(private songs: string[]) {}

  hasNext(): boolean {
    throw new Error("TODO");
  }

  next(): string {
    throw new Error("TODO");
  }
}

class ReverseIterator implements MyIterator<string> {
  private index: number;

  constructor(private songs: string[]) {
    this.index = songs.length - 1;
  }

  hasNext(): boolean {
    throw new Error("TODO");
  }

  next(): string {
    throw new Error("TODO");
  }
}

class Playlist implements Collection<string> {
  private songs: string[] = [];

  add(song: string): this {
    throw new Error("TODO");
  }

  createIterator(): MyIterator<string> {
    throw new Error("TODO");
  }

  createReverseIterator(): MyIterator<string> {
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
const result: string[] = [];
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
