function checkStation(name, willFail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (willFail) reject(new Error(`${name} is OFFLINE`));
      else resolve(`${name} is OK`);
    }, Math.random() * 1000);
  });
}
const stations = [
  checkStation("Chennai", false),
  checkStation("Bangalore", true),
  checkStation("Vijayawada", false),
  checkStation("Nellore", true),
];

Promise.all(stations)
.then((result)=>{
  console.log("promise.all function:",result)
})
.catch((error)=>{
  console.log("Error promise message: ",error.message)
})
.finally(()=>{
  console.log("successfully done the promise.all function")
})

Promise.allSettled(stations)
.then((results) => {

    let summary = {
      okCount: 0,
      failedCount: 0,
      failedStations: []
    };

    results.forEach((result) => {
      if (result.status === "fulfilled") {
        summary.okCount++;
      } else {
        summary.failedCount++;
        summary.failedStations.push(result.reason.message);
      }
    });

    console.log("Summary:", summary);

})
.catch((error) => {
    console.log("Error:", error.message);
})
.finally(() => {
    console.log("successfully done the promise.allSettled");
});

// Error promise message:  Bangalore is OFFLINE
// successfully done the promise.all function
// Summary: {
//   okCount: 2,
//   failedCount: 2,
//   failedStations: [ 'Bangalore is OFFLINE', 'Nellore is OFFLINE' ]
// }
// successfully done the promise.allSettled

//all function it will give all conditions pass only all output will give otherwise it will run an error
// allsettled it will giv what pause that will give after error one will come with error status is rejected
// difference is all function should see the pass all the conditions and allsettled function is not like that it will run the what condition true it will give and rejected one is also come with error