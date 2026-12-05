# SOLID — summary

| | Principle | In one phrase | Symptom of violation | Tool |
|---|---|---|---|---|
| S | Single Responsibility | one reason to change | the class is edited by different people for different reasons | split into separate classes |
| O | Open/Closed | add, don't edit | an `if` / `switch` by type keeps growing | polymorphism |
| L | Liskov Substitution | a child can replace its parent | `throw` in an inherited method, `instanceof` checks | correct hierarchy, composition |
| I | Interface Segregation | small interfaces | stub methods that throw "not implemented" | split into abilities |
| D | Dependency Inversion | depend on abstractions | `new ConcreteThing()` inside a class | dependency injection |
