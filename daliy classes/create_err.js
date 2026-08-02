class AgeError extends Error{}

function checkAge(age){
    if(age < 18){
        throw new AgeError('Age must be 18 or above');
    }
    console.log("you can vote");
}
try{
    checkAge(15)
}catch(err){
    console.log("Error :",err.message);
}finally{
    console.log("program finshied");
}