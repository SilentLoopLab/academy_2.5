class Device{
    constructor() {}
}

class CPU extends Device{
    name: string;
    constructor() {
        super();
        this.name = "CPU";
    }
}
class RAM extends Device{
    name: string;
    constructor() {
        super();
        this.name = "RAM";
    }
}

class PC extends CPU, RAM{
    
}