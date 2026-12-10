// Task 4. Facade — smart home
// Lights, Tv and Sound are given. Do not change them.
// Write HomeFacade: one simple method instead of three separate calls.

class Lights {
    on() { return "lights on"; }
    off() { return "lights off"; }
}

class Tv {
    on() { return "tv on"; }
    off() { return "tv off"; }
}

class Sound {
    setVolume(level) { return "volume " + level; }
}

class HomeFacade {
    // TODO: private instances of Lights, Tv, Sound

    movieNight() {
        // TODO: lights off, tv on, volume 20 — return the results as an array
    }

    goodNight() {
        // TODO: tv off, lights off — return the results as an array
    }
}

const home = new HomeFacade();

console.log(home.movieNight()); // [ 'lights off', 'tv on', 'volume 20' ]
console.log(home.goodNight());  // [ 'tv off', 'lights off' ]
