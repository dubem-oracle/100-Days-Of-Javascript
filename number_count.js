const prompt = require ("prompt-sync")()

let number = Number(prompt("ENTER NUMBER: "));
let savedNumber = number;
let sum = 0;

while (isNaN(number)){
    console.log("INVALID INPUT");
    number = Number(prompt("ENTER NUMBER: "));

result = number % 10
sum += number;
number = Math.floor(number/10)
}
if (number < 10){
    console.log(sum);
}
else{

while(result > 0){
	result = sum % 10;
	total += result;
	sum =Math.floor( sum/10);
	}


console.log(total)
}
