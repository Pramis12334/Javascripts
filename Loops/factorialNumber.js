const num = 2;
let resultMsg;
function factorialCalculator(num){
  let result = 1;
  for(let i=1;i<=num;i++){
    result = result *i;
  }
  resultMsg = `Factorial of ${num} is ${result}`;
  console.log(resultMsg);
  return result;
}
let factorial = factorialCalculator(num);