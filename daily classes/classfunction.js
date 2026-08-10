class Car{
    constructor(brand){
        this.brand=brand;
    }
    start(brand){
        console.log(`${this.brand} available`);
    }
    stop(){
        console.log("stock unavailable");
    }
}
const newcar = new Car("toyoto");
newcar.start();
newcar.stop();
class Toyota extends Car{
    constructor(){
        super("Toyota");
    }
}

const newcar1= new Toyota();
newcar1.start();
newcar1.stop();