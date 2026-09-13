let inventory = [];
function findProductIndex(productName){
  for(let i =0; i<inventory.length; i++){
    if (inventory[i].name === productName.toLowerCase()){
      return i;
    }
  }
  return -1;
}
findProductIndex("flour");

function addProduct(product){
  let name = product.name.toLowerCase();
  const i = findProductIndex(name);
    if(i !== -1){
      inventory[i].quantity += product.quantity;
      console.log(`${name} quantity updated`);
    } else {
    product.name = name;
    inventory.push(product);
    console.log(`${name} added to inventory`);
    }
}
console.log(addProduct({name: "FLOUR", quantity: 5}));

function removeProduct(named,quantity){
  let name = named.toLowerCase()
  let i = findProductIndex(name);
  if(i === -1){
      console.log(`${name} not found`);
      return;
    }
      if(inventory[i].quantity < quantity){
        console.log(`Not enough ${name} available, remaining pieces: ${inventory[i].quantity}`);
        return;
      }
      inventory[i].quantity -= quantity;
      console.log(`Remaining ${inventory[i].name} pieces: ${inventory[i].quantity}`);
      
      if(inventory[i].quantity ===0){
        inventory.splice(i,1);
      }
}

console.log(removeProduct("FLOUR", 5));