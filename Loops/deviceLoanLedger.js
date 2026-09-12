const equipmentLedger = {
  "1": { type: "PC", status: "CheckedOut", borrower: { name: "John Smith", email: "john@acme.org" }, dueDate: "11/30/2025" },
  "2": { type: "Laptop", status: "CheckedIn", borrower: { name: "", email: "" }, dueDate: "" },
  "3": { type: "Laptop", status: "CheckedOut", borrower: { name: "Jane Doe", email: "jane@acme.org" }, dueDate: "10/31/2025" },
  "4": { type: "iPad", status: "CheckedIn", borrower: { name: "", email: "" }, dueDate: "" }
};

function checkoutDevice(ledger,assetTag,borrower){
  let updatedLedger = structuredClone(ledger);
  let confirmationString;
  if(!updatedLedger[assetTag]){
    return {
      ledger: updatedLedger,
      message: `Device ${assetTag} has not found`,
    };
  }
  if(updatedLedger[assetTag].status === "CheckedOut"){
    return {
      ledger: updatedLedger,
      message: `Device ${assetTag} is already checked out.`
    };
  }
    updatedLedger[assetTag].borrower.name = borrower.name;
    updatedLedger[assetTag].borrower.email = borrower.email;
    updatedLedger[assetTag].status = "CheckedOut";
    confirmationString = `Device ${assetTag} has been checked out to ${borrower.name}.`;


  return {ledger: updatedLedger, message: confirmationString};
}

console.log(checkoutDevice(equipmentLedger,"2",{name: "Pramis Raya",email: "purenpal@gmail.com"}));

function checkinDevice(ledger,assetTag){
  let cloneLedger = structuredClone(ledger);
  if(!cloneLedger[assetTag]){
    return {
      ledger,
      message: `Device ${assetTag} was not found.`
    }
  }
  cloneLedger[assetTag].borrower.name = "";
  cloneLedger[assetTag].borrower.email = "";
  cloneLedger[assetTag].dueDate = "";
  cloneLedger[assetTag].status = "CheckedIn";

  return {
    ledger: cloneLedger,
    message: `Device ${assetTag} has been checked in.`
  }
}
console.log(checkinDevice(equipmentLedger,"1"))

function listOverdueDevices(ledger,today){
  let overdueDevice = [];
  function dateToNumber(date){
    const [month, day, year] = date.split('/');
    return Number(year) *10000 + Number(month) * 100 + Number(day);
  }
  const todayDate = dateToNumber(today);
  for(let i =1; i<=Object.keys(ledger).length; i++){
    if(dateToNumber(ledger[i].dueDate)<todayDate && ledger[i].status === "CheckedOut"){
    overdueDevice.push(ledger[i]);
  }
  }
  overdueDevice.sort((a,b) => dateToNumber(a.dueDate) - dateToNumber(b.dueDate));
  
  return overdueDevice;
}

console.log(listOverdueDevices(equipmentLedger,"13/30/2025"));

function serializeLedger(ledger){
  return JSON.stringify(ledger);
}
console.log(equipmentLedger);

function loadLedger(ledger){
  return JSON.parse(ledger);
}
console.log(equipmentLedger);