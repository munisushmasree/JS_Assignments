const fruits1=Promise.resolve("Apple");
const fruits2=Promise.resolve("Banana");
const fruits3=Promise.resolve("Orange");
const fruits4=Promise.resolve()
Promise.all([fruits1,fruits2,fruits3,fruits4])
.then((result)=>{
console.log("Promise.all:",result);
throw new Error("promise.all is undefined")
})
.catch((err)=>{
    console.log("Error: ",err.message);
})
.finally(()=>{
    console.log("successfully runned promise.all")
})
Promise.allSettled([fruits1,fruits2,fruits3,fruits3])
.then((result)=>{
  console.log("Promise.allSettled:",result)
})
.catch((err)=>{
    console.log("Error:",err.message);
})
.finally(()=>{
    console.log("Promise.allSettled successfully")
})
const fast = new Promise ((resolve)=>{
  setTimeout(()=>resolve("Fast"),1000)
});
const slow = new Promise ((resolve)=>{
  setTimeout(()=>resolve("slow"),5000)
});
Promise.race([fast,slow])
.then((result)=>{
  console.log("Promise.race:",result)
});
Promise.any([fruits1,fruits2,fruits3])
.then((result)=>{
  console.log("Promise.any:",result)
});
