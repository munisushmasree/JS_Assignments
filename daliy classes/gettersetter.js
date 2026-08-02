class Car{
    constructor(brand){
        this.brand=brand;
        this._speed = 0;
        this._color = "white";
    }
    set speed(value){
        if(value < 0 || value > 120){
            console.log("Speed must be between 0 an 120")
        }
        if(typeof value !== "number"){
            console.log("speed must br a number");
            return;
        }
        this._speed=value;
    }
    get speed(){
        return this._speed;
    }
    set color(value){
        if(value === "pink" || value === "red"){
            console.log(`color should not be ${value}`);
            return;
        }
        if(typeof value !== "string"){
            console.log("color type must be a string");
            return;
        }
        this._color=value;
    }
    get color(){
        return this._color;
    }
}

const newcar = new Car("Tata");
console.log(newcar)
newcar.speed=120;
console.log(newcar);
newcar.color="pink";
console.log(newcar);
newcar.color="red";
console.log(newcar)