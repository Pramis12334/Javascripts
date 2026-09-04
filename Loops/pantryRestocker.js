const pantry = [
  { sku: "A10", name: "Tomatoes", qty: 4, expires: "2027-01-01", zone: "fridge" },
  { sku: "D43", name: "Pineapples", qty: 2, expires: "2020-01-01", zone: "general" }
];

const rawData = [
  "A10|Tomatoes|5|2027-01-01",
  "B21|Bananas|10|2027-01-01",
  "C32|Eggs|3|2027-01-01|fridge",
  "C32|Eggs|3|2027-01-01",
  "D43|Pineapples|0|2027-01-01",
  "E54|Peppers|-1|2027-01-01|fridge"
];

function parseShipment(rawData){
    let shipment = [];
  for(let i=0; i< rawData.length; i++){
  
    const parts= rawData[i].split("|");
    
    if(shipment.some(item => item.sku === parts[0])){
      continue;
    }
    const item = {
      sku: parts[0],
      name: parts[1],
      qty: Number(parts[2]),
      expires: parts[3],
      zone: parts[4] || "general",
    }
      shipment.push(item);
  }
  return shipment;  
}

const shipment = parseShipment(rawData);
console.log(`Shipment: ${shipment}`);

function planRestock(pantry, shipment){
  let actions = [];
  for(let i = 0; i<shipment.length; i++){
    if(shipment[i].qty <=0){
      let action = {
      type: "discard",
      item: shipment[i],
      };
      actions.push(action);
    }
    else if(pantry.some(item => item.sku === shipment[i].sku)){
      let action = {
        type: "restock",
        item: shipment[i]
      };
      actions.push(action);
    } else {
      let action = {
        type: "donate",
        item: shipment[i]
      };
      actions.push(action);
    }
  
  }
  
  return actions;
}

const actions = planRestock(pantry,shipment);
console.log(`Actions: ${actions}`);

function groupByZone(actions){
  const groups = {};
  for(let i =0; i< actions.length; i++){
    const zone = actions[i].item.zone;
    if(!groups[zone]){
      groups[zone] = []; 
    }
    groups[zone].push(actions[i]);
  }
  console.log(groups);
  return groups;
}
const grouped = groupByZone(actions);
console.log(`Group: ${grouped}`);

function clonePantry(pantry){
  const newPantry = [];
  for(let i =0; i<pantry.length; i++){
    const copy = {...pantry[i]};
    newPantry.push(copy);
  }
  return newPantry;
}