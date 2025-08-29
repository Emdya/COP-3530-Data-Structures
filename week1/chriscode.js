//This is the file where you will write your code for week 1
const inventory = [  //Creation of an array
    {
        id: "1", //Property of an object 
        name: "bread", //Propert of an object
        type: "food", //Property of an object
    },
      {
        id: "2",
        name: "milk",
        type: "beverage",
    },
    {
        id: '3',
        name: 'water',
        type: 'beverage',
    }    
]
let cart = [] //Creation of an empty array 
const getInventory = () => { //Creation of a constant function called getInventory
    return inventory
};
const printInventory = () => { //Creation of a constant function called printInventory , prints the array called inventory
    console.log(inventory)
}
getInventory(); //Calls the function getInventory
printInventory(); //Calls the function printInventory
const getCart = () => { //Empty array called cart
    return cart
};
console.log(getCart()); //Prints the empty array cart

function addToCart(itemId) { //Creation of a function called addToCart with a parameter itemId
    const item = inventory.find(product => product.id === itemId);//Creation of a variable called item, 
    if (item) {
        cart.push(item);
        console.log(`${item.name} has been added to your cart.`);
    } else {
        console.log(`Item with id ${itemId} not found in inventory.`);
    }
}
addToCart("2");
console.log(getCart());
