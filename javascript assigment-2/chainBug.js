// but Station 2 does NOT actually wait for Station 1's delayed work.
function stationOneWork() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("n Parcel sorted at Station 1"), 1500);
  });
}
function stationTwoWork(data) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`n Station 2 processed: ${data}`), 500);
  });
}
function runPipeline() {
  return Promise.resolve("n Parcel dispatched")
    .then((data) => {
      console.log("Step 1:", data);
      return stationOneWork(); // BUG: result is never returned or awaited
    })
    .then((data) => {
      console.log("Step 2:", data); // logs "undefined" instead of Station 1's result
      return stationTwoWork(data);
    })
    .then((finalData) => {
      console.log("Step 3:", finalData);
    });
}
runPipeline();

async function runPipeline1(){
  const data = await Promise.resolve("Parcel1 dispacted");
  console.log("step 1:", data);

  const station1Result = await stationOneWork();
  console.log("step 2 : ",station1Result);

  const finalData = await stationTwoWork(station1Result);
  console.log("step 3: ",finalData);
}
runPipeline1()

// here the bug is the first .then() lo 
//stationOneWork() should not return the code so that the value is undefined and its console.log() decalre undefined no
// after keep return the program run without bug
//now the output
// Step 1: n Parcel dispatched
// step 1: Parcel1 dispacted
// Step 2: n Parcel sorted at Station 1
// step 2 :  n Parcel sorted at Station 1
// Step 3: n Station 2 processed: n Parcel sorted at Station 1
// step 3:  n Station 2 processed: n Parcel sorted at Station 1