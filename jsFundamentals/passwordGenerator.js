function generatePassword(length){
  const randomCharacter="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";
  let password = "";
  for(let i =0; i<length; i++){
    password += randomCharacter[Math.floor(Math.random() * (randomCharacter.length - length))];
  }
  return password;
}
let password = generatePassword(10);
console.log(`Generated password: ${password}`);