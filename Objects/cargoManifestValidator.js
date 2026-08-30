const cargoManifest={ containerId: 68, destination: "Salinas", weight: 101, unit: "lb", hazmat: true };

function normalizeUnits(manifest) {
  let newManifest = { ...manifest};
  if(manifest.unit === "lb") {
    newManifest.weight = manifest.weight * 0.45;
  }
    newManifest.unit = "kg";
    return newManifest;
}

function validateManifest(manifest) {
  let newManifest = {};
  if(manifest.hasOwnProperty("containerId")) {
    if(typeof manifest.containerId !== "number" || manifest.containerId <=0 || !Number.isInteger(manifest.containerId)) {
    newManifest.containerId = "Invalid";
  } 
  } else if(!manifest.hasOwnProperty("containerId")){
    newManifest.containerId = "Missing";
  }
  if(manifest.hasOwnProperty("destination")) {
    if(typeof manifest.destination!== "string" || manifest.destination.trim() === "") {
    newManifest.destination = "Invalid";
  }
  } else if(!manifest.hasOwnProperty("destination")) {
    newManifest.destination = "Missing";
  }
   if(manifest.hasOwnProperty("weight")) {
    if(typeof manifest.weight!== "number" || manifest.weight <=0 || Number.isNaN(manifest.weight) ) {
    newManifest.weight = "Invalid";
  }
  } else if(!manifest.hasOwnProperty("weight")) {
    newManifest.weight = "Missing";
  }
   if(manifest.hasOwnProperty("unit")) {
    if(manifest.unit !== "lb" && manifest.unit !== "kg") {
    newManifest.unit = "Invalid";
  } 
  } else if(!manifest.hasOwnProperty("unit")) {
    newManifest.unit = "Missing";
  } 
  if(manifest.hasOwnProperty("hazmat")) {
    if(typeof manifest.hazmat!== "boolean") {
    newManifest.hazmat = "Invalid";
  } 
  } else if(!manifest.hasOwnProperty("hazmat")) {
    newManifest.hazmat = "Missing";
  }
  return newManifest;
}

function processManifest(manifest) {
  const errors = validateManifest(manifest);
  if(Object.keys(errors).length === 0){
    
  const newManifest = normalizeUnits(manifest);
  console.log(`Validation success: ${manifest.containerId}`);
    console.log(`Total weight: ${newManifest.weight} kg`);
  } else {
    console.log(`Validation error: ${manifest.containerId}`);
    console.log(errors);
  }
  
  
}

console.log(processManifest({ containerId: -88, destination: "Soledad", weight: NaN }));