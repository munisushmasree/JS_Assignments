function fetchuser(){
    return new Promise((resolve,reject)=>{
        console.log("Line no:3 Fetching user......")
        setTimeout(()=>{
            reject (new Error("Server is down"));
        },2000);
    });
}
async function getuser() {
    try{
        console.log("lineno:11 inside try block");
        const user = await fetchuser();
        console.log("Lineno:13 User:",user);
    }catch(error){
        console.log("Lineno:15 inside catch block");
        console.log("Lineno:16 Error:",error.message);
    }finally{
        console.log("Lineno:18 inside finally block");
        console.log("Lineno:19 Request finshied")
    }
    
}
console.log("lineno:23 program started");
getuser();
// console.log("Lineno:25 program ended")