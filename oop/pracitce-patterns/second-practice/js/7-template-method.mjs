// Template Method: the parent class fixes the order of steps,
// subclasses fill in the steps that differ.

class Report {
  constructor() {
    // JS has no "abstract": block direct `new Report()` by hand
    if (new.target === Report) {
      throw new Error("Report is abstract");
    }
  }

  // the template method: the algorithm skeleton, same for everyone
  generate() {
    throw new Error("TODO");
  }

  header() {
    throw new Error("header() must be implemented");
  }

  rows() {
    throw new Error("rows() must be implemented");
  }

  // a step with a default; subclasses may override it
  footer() {
    return "--- end ---";
  }
}

class SalesReport extends Report {
  header() {
    throw new Error("TODO");
  }

  rows() {
    throw new Error("TODO");
  }
}

class UsersReport extends Report {
  header() {
    throw new Error("TODO");
  }

  rows() {
    throw new Error("TODO");
  }

  footer() {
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


try {
  new Report();
} catch (e) {
  console.log(e.message); // Report is abstract
}
