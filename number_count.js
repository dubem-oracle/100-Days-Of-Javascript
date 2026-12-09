const prompt = require ("prompt-sync")()
let number = Number(prompt("ENTER A NUMBER: "));
let sum = 0;
while (isNaN(number)){
    console.log("INVALID INPUT");
    let number = Number(prompt("ENTER A NUMBER: "));

number = number % 10
sum += number;
number = Math.floor(number/10)
}
//if (number < 10){
    console.log(sum);

