 setInterval(()=>{
    console.log("Time interval in 1 second");
 },3000);
 setTimeout(()=>{
    console.log("start announcement of time")
 },1000);
 Promise.resolve("chennai parcel")
 .then((parcel)=>{
    console.log("station 1 reached",parcel);
    console.log("depsite to the station");
    return ("bangolre parcel");
 })
 .then((parcel)=>{
    console.log("station 2 reached",parcel);
    console.log("Repair the parcel");
    throw new Error("getting delayed")
 })
 .catch((error)=>{
    console.log("repair",error.message);
 })
 .finally(()=>{
    console.log("successful delivered");
 })