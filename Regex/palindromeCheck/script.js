const btn = document.getElementById("check-btn");
const input = document.getElementById("text-input");
const res = document.getElementById("result");
function isPalindrome(s){
  let reg=s.replace(/[\s.,_|\-:!?'()/]/g,"").toLowerCase();
  console.log(reg);
  let res = false;
  for(let i =0; i< reg.length; i++){
    if(reg[i] == reg[reg.length-1-i]){
      res = true;
    } else {
      return res = false;
    }
  }
  return res;
}
console.log(isPalindrome("A"));

btn.addEventListener("click",() => {
  if(!input.value){
    alert("Please input a value.");
  }
  const result = isPalindrome(input.value);

  if(result){
    res.textContent = `${input.value.trim()} is a Palindrome.`;
  } else {
    res.textContent = `${input.value.trim()} is not a Palindrome`;
  }
});