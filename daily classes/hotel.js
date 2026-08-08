console.log("-----RESTAURANT----");
let menubiryani=[{
    name:"Chicken Biryani",
    price:210,
    id:1
},{
    name:"Mutton Biryani",
    price:253,
    id:2
},{
    name:"Veg Biryani",
    price:154,
    id:3
},{
    name:"Egg Biryani",
    price:154,
    id:4
},{
    name:"Veg Family Pack",
    price:383,
    id:5
},{
    name:"chilli Chicken",
    price:264,
    id:6
},{
    name:"chicken 65",
    price:264,
    id:7
}
]

let user="Mutton Biryani";
function menucard(menubiryani,user){
    console.log("---MENU CARD----");
    for (i=0;i<menubiryani.length;i++){
        if(menubiryani.name[i] === user){
            console.log(menubiryani.price[i]);
        }

    }

}
menucard(menubiryani,user)