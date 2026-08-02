const mirror1 = new Promise((_, reject) => setTimeout(() => reject("Mirror 1 down"), 200));
const mirror2 = new Promise((resolve) => setTimeout(() => resolve("Mirror 2 OK"), 800));
const mirror3 = new Promise((_, reject) => setTimeout(() => reject("Mirror 3 down"), 400));
Promise.race([mirror1,mirror2,mirror3])
.then((result)=>{
    console.log("Promise.race function: ",result)
})
.catch((error)=>{
    console.log("Race Error: ",error)
})

Promise.any([mirror1,mirror2,mirror3])
.then((result)=>{
    console.log("Any function: ",result)
})
.catch((error)=>{
    console.log("Error:",error)
})

const failsmirror1 = new Promise((_, reject) => setTimeout(() => reject("Mirror 1 down"), 200));
const failsmirror2 = new Promise((_, reject) => setTimeout(() => reject("Mirror 2 OK"), 800));
const failsmirror3 = new Promise((_, reject) => setTimeout(() => reject("Mirror 3 down"), 400))
const failsmirror4 = new Promise((_, reject) => setTimeout(() => reject("Mirror 4 down"), 600))

async function checksolve(){
    try {
        const results = await Promise.any([
        failsmirror1,
        failsmirror2,
        failsmirror3,
        failsmirror4
    ])
    console.log(results)
    }catch(error){
        console.log(" Uncaught Error message: ",error)
        console.log("Error Type: ",error.constructor.name)
    }
}
checksolve()