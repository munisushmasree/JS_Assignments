console.log("====student details =====");
function getstudent(){
    return new Promise((resolve)=>{
        setTimeout(()=> resolve ({id: 101}),1000);
    })
}
function getMarks(studentid){
    return new Promise((resolve)=>{
        setTimeout(()=> resolve({marks: 95}),1000);
    })
}
getstudent()
.then((student)=>{
    console.log("student found");
    console.log(student);
    return getMarks(student);
})
.then((marks)=>{
    console.log("marks founds");
    console.log(marks);
})
.catch((err)=>{
    console.log("Error:",err.message);
})
.finally(()=>{
    console.log("Process completed");
})