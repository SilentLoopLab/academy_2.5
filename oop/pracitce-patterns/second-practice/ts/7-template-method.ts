export {}; // makes this file a module

abstract class Report {
  generate(): string {
    throw new Error("TODO");
  }

  protected abstract header(): string;
  protected abstract rows(): string[];

  protected footer(): string {
    return "--- end ---";
  }
}

class SalesReport extends Report {
  protected header(): string {
    throw new Error("TODO");
  }

  protected rows(): string[] {
    throw new Error("TODO");
  }
}

class UsersReport extends Report {
  protected header(): string {
    throw new Error("TODO");
  }

  protected rows(): string[] {
    throw new Error("TODO");
  }

  protected footer(): string {
    throw new Error("TODO");
  }
}

console.log(new SalesReport().generate());
// SALES
// Mon: 120
// Tue: 90
// --- end ---

console.log(new UsersReport().generate());
// USERS
// new: 15
// total users: 1500

// const r = new Report(); // compile error: cannot create an instance of an abstract class
