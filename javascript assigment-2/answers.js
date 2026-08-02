// step-1
// The .then() callbacks run first because they are placed in the
// Microtask Queue, and JavaScript always processes all microtasks
// before taking the next task from the Macrotask Queue (where
// setTimeout callbacks are stored).
// */
//step-2
// await only pauses the current async function; it does not block
// the JavaScript engine, so other code can continue running normally.
// */
// step-3
// The loop variable will contain the Promise object itself because
// for...of does not automatically wait for or resolve promises.
// */
//step-4
// status: "fulfilled"  -> accompanied by a "value" field
// status: "rejected"   -> accompanied by a "reason" field
// */