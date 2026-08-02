outer :for (let i=0; i<3; i++){
for (let j=0; j<3; j++) {
        if (j === 1) continue; // skip j ===1
        if (i === 2) break outer;  //exit both loops
        console.log(i,j);
}
}

function findMatch(matrix,target){
    for(const row of matrix){
        for (const cell of row){
            if(cell == target) return true; 
        }
    }
    return false;
}