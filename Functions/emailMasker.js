function maskEmail(email) {

    //This will get backofemail\. for eg: @gmail.com
  const emailBack = email.slice(email.indexOf("@") - 1);

  //This will get first letter of email
  const emailFirst = email.slice(0,1);

  //This will hide the middle part of email with "*"
  const emailAsterisk = "*".repeat(email.indexOf(emailBack)-1);
  const maskEmailed = emailFirst+emailAsterisk+emailBack;
  return maskEmailed;
}
const email = "rameshkaka@gmail.com";
console.log(maskEmail(email));