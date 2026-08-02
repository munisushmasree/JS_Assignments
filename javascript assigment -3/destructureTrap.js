const config = {
    host: "localhost",
    port: 8080,
    db: { name: "orders", replica: null}
};
const {
    host,
    port: PORT,
    db: {name: dbName, replica = "primary"},
    timeout = 5000
} = config;
console.log(dbName);
console.log(replica);
console.log(timeout);
console.log(host);
console.log(PORT);
//config.host replace the host it will come output
//config.port replace the PORT
//config.db.name replace the dName
//config.db.replica replac the replica
//timeout not declare in the config when we destruture then we add this variable we declare there no
//output
//PORT = 8080;
//dName = orders
//replica = null //default we cant the value if the value is undefiend then will assign if value is declare not assign
const arr = [1,2, ,4];
const [first, second, third=99, fourth]= arr;
console.log(first);
console.log(second);
console.log(third);
console.log(fourth);
//output
//1 //2 //3 //4
// here the index 2 is the value is not declared so that we assign means it appiles