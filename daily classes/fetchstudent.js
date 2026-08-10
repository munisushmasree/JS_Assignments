const location =[
    {id:1, name: "Hyderabad"},
    {id:2, name:"Bangalore"},
    {id:3, name:"Chennai"}
]
const employees = [
    {id:101, name:"Phani",locationid:1},
    {id:103, name:"Sree",locationid:3},
    {id:104, name:"nikhitha", loacationid:2},
    {id:105, name:"harshi", locationid:1},
    {id:106, name:"jahnavi",locationid:2}
];
employees.forEach(employee => {
    const local= location.find(value => value.id === employees.loacationid);
    console.log(`${employee.name} work in ${location.name}`);
})