function unreliableServer(delayMs, label) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`Response from ${label}`), delayMs);
  });
}
unreliableServer(3000, "Server A");

function withTimeout(promise, ms){
    const promisereject = new Promise((_, reject)=>{
        setTimeout(()=>{
            reject(new Error("Timeout"))
        },ms)
    })
    return Promise.race([promise,promisereject]);
}

withTimeout(unreliableServer(3000,"Server A"),1000)
.then((result)=>{
    console.log(result);
})
.catch((error)=>{
    console.log("Error: ",error.message)
})

withTimeout(unreliableServer(500, "Server B"),1000)
.then((result)=>{
    console.log(result);
})
.catch((err)=>{
    console.log("Error: ",err.message);
})


//expected output
// Response from server B
// Error : Timeout //this is server A  catch output

//here what happen because withTimeout(unreliableServer(3000,"Server A"),1000)  in side function perform 3sec out side function 1sec so that this is timeout the function 
// so that the error msg came and error msg console last of the output will come last
