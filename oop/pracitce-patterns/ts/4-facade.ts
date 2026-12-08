export {}; // makes this file a module (its names do not clash with other files)

// Task 4. Facade — smart home
// Lights, Tv and Sound are given. Do not change them.
// Write HomeFacade: one simple method instead of three separate calls.

class Lights {
    on(): string { return "lights on"; }
    off(): string { return "lights off"; }
}

class Tv {
    on(): string { return "tv on"; }
    off(): string { return "tv off"; }
}

class Sound {
    setVolume(level: number): string { return "volume " + level; }
}

class HomeFacade {
    // TODO: private instances of Lights, Tv, Sound

    movieNight(): string[] {
        // TODO: lights off, tv on, volume 20 — return the results as an array
        throw new Error("TODO");
    }

    goodNight(): string[] {
        // TODO: tv off, lights off — return the results as an array
        throw new Error("TODO");
    }
}

const home = new HomeFacade();

console.log(home.movieNight()); // [ 'lights off', 'tv on', 'volume 20' ]
console.log(home.goodNight());  // [ 'tv off', 'lights off' ]
