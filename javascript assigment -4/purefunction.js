console.log("======== Step-1 ========")
console.log("------- Pure Functions & Immutability ------");
const Cart={
    items: [
        {id:1, name:"Pizza", quantity:4},
        {id:2, name:"Pasta", quantity:3},
        {id:3, name:"Maggie", quantity:5}
    ]
}
function addItem(Cart, item){
    return{
        ...Cart,
        items:[...Cart.items, item]
    };
}
const newcart = addItem(Cart,{
    id:4, name:"Pop Corn", quantity:4
});
console.log("Original cart: ",Cart);
console.log("New Cart: ",newcart);
function removeitem(Cart,id){
    return {
        ...Cart,
        items: Cart.items.filter(idvalue => idvalue.id !== id )
    }
}
function updateQuantity(cart, id1, newquantity){
    return {
        ...Cart,
        items: Cart.items.map(value => value.id === id1 ?{...value, quantity:newquantity}:value)
    }
}
const removeitems = removeitem(Cart,3);
console.log("Remove Cart item: ",removeitems);
const updateitem = updateQuantity(Cart,2,7);
console.log("Update Cart item: ",updateitem);