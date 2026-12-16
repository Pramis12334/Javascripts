let logs_1 = [
  "INFO: Server started on port 3000",
  "DEBUG: user=admin token=abc123 connected",
  "WARN: High memory usage detected at 87%"
];

let logs_2 = [
  "FATAL: System overload detected, shutting down",
  "DEBUG: token=def456$ refreshed for session",
  "ERROR: Null pointer exception in module auth"
];

let logs_3 = [
  "ERROR: Failed to connect to db, retry=3",
  "DEBUG: api_key=XYZ789 used in request",
  "/INFO: Cache cleared successfully",
  "WARN: Disk usage at 92%, threshold=90%",
  "/INFO: Disk usage stabilized"
];

function sanitizeLog(entry, disallowedCharacters){
  let modified = "";
  for(const char of entry){
    let isDis;
    for(const dis of disallowedCharacters){
      if(char === dis){
        isDis = true;
      }
    }
    modified += isDis ? "#" : char;
  }
  return modified;
}
console.log(sanitizeLog("DEBUG: Server started on port 3000",["e", "E", "o", "r"]));
function cleanLogs(logs, disallowedCharacters){
  let X = 0;
  let Y = 0;
  let Z = 0;
  for(const char of logs){
    if(char) X++;
    if(char[0] === "/"){
      Z++;
    } else {
      for(const ch of char){
      if(ch === "$"){
          return "Sanitizing stopped. Failure Reason: Fatal character occurred.";
      }
    }
    sanitizeLog(char,disallowedCharacters);
      Y++;
    }
    
  }
  return `Total Entry Count: ${X}. Sanitized Entry Count: ${Y}. Informational Entry Count: ${Z}. Finished sanitizing logs.`;
}
console.log(cleanLogs(logs_3, ["a", "A", "c", "T"]));