export {}; // makes this file a module (its names do not clash with other files)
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
    private tv: Tv;
    private sound: Sound;
    private lights: Lights;
    constructor() {
        this.tv = new Tv();
        this.sound = new Sound();
        this.lights = new Lights();
    }
    movieNight(): string[] {
        return [this.lights.off(), this.tv.on(), this.sound.setVolume(20)];
    }

    goodNight(): string[] {
        return [this.tv.off(), this.lights.on()];
    }
}

const home = new HomeFacade();

console.log(home.movieNight()); // [ 'lights off', 'tv on', 'volume 20' ]
console.log(home.goodNight());  // [ 'tv off', 'lights off' ]
