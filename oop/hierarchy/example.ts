class FootballTeam {
    public players: Player[];
    constructor(players: Player[]) {
        this.players = players;
    }
}

class Player {
    public name: string;
    public age: number;
    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }
}

const players: Player[] = [];

for (let i = 0; i < 11; ++i) {
    players.push(new Player("Zlatan", i + 18));
}

let team: FootballTeam | null = new FootballTeam(players);
console.log(team);
team = null;
console.log(team);
console.log(players);
