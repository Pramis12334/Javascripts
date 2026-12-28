const regexPattern = document.getElementById('pattern');
const stringToTest = document.getElementById("test-string");
const testButton = document.getElementById("test-btn");
const testResult = document.getElementById("result");
const caseInsensitiveFlag = document.getElementById("i");
const globalFlag = document.getElementById("g");

function getFlags(){
  let string = "";
 if(caseInsensitiveFlag.checked) {
    string += "i";
  }
  if(globalFlag.checked){
    string += "g";
  }
  return string;
}

testButton.addEventListener("click",() => {
  const flags = getFlags();
  const reg = new RegExp(regexPattern.value,flags);
  const text = stringToTest.textContent;
  
  const matches = text.match(reg);
  if(matches){
    console.log(matches.join(" ,"));
    testResult.textContent = matches.join(", ");
    stringToTest.innerHTML = text.replace(reg,(match) => `<span class='highlight'>${match}</span>`);
  } else {
    testResult.textContent = "no match";
  }
})