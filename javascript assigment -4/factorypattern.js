console.log("==== step-6 ====");
console.log("----- Factory Pattern -------");
function StandardRoom(){
    return {
        roomtype: "StandardRoom"
    }
};
function DeluxeRoom(){
    return {
        roomtype: "DeluxeRoom"
    }
}
function SuiteRoom(){
    return {
        roomtype: "SuiteRoom"
    }
}
function RoomFactory(type){
    if (type === "standard") {
        return StandardRoom();
    }

    if (type === "deluxe") {
        return DeluxeRoom();
    }

    if (type === "suite") {
        return SuiteRoom();
    }
}

const room1 = RoomFactory("standard");
const room2 = RoomFactory("deluxe");
const room3 = RoomFactory("suite");

console.log(room1);
console.log(room2);
console.log(room3);