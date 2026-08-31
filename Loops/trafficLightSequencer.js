const config1 = {
  fault: false,
  phases: [
    { color: "green", duration: 5 },
    { color: "yellow", duration: 2 },
    { color: "red", duration: 4 }
  ]
};

const config2 = {
  fault: false,
  phases: [
    { color: "red", duration: 3 },
    { color: "yellow", duration: -2 },
    { color: "green", duration: 6 }
  ]
};

const config3 = {
  fault: true,
  phases: [
    { color: "green", duration: 5 },
    { color: "yellow", duration: 2 },
    { color: "red", duration: 6 }
  ]
};

const config4 = {
  fault: false,
  phases: []
};

function runSequence(config, cycles) {
  if (config.fault) {
    console.log("Faulted phase!");
    return;
  }

  if (!config.phases || config.phases.length === 0) {
    console.log("No phases found");
    return;
  }

  for (let i = 0; i < cycles; i++) {
    for (let j = 0; j < config.phases.length; j++) {
      const phase = config.phases[j];
      if (phase.duration <= 0) {
        console.log("Invalid phase detected");
      } else {
        console.log(`Switching to ${phase.color} for ${phase.duration} s`);
      }
    }
  }
}

runSequence(config1,1);

function generateTimeline(config,cycles){
  let total = [];
  let totalDuration = 0;
  for (let cycle=0; cycle<cycles;cycle++){
  for(const phase of config.phases){
    totalDuration += phase.duration;
    console.log(totalDuration);
    total.push(totalDuration);
  }
  }
  return total;
}

generateTimeline(config1,1);

