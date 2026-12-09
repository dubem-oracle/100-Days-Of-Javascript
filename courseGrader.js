const prompt = require ("prompt-sync")()

let studentNumber = Number(prompt("Enter the number of students enrolled: "));
let quizzesNumber = Number(prompt("Enter the number of quizzes taken: "));

let sum = 0;
let sumOfStudent = 0;

let studentArray = [];
let average = [];
let averageOfStudent = []

for (let studentIndex = 0; studentIndex < studentNumber; studentIndex++){
    sumOfStudent = 0;
    studentArray[indexStudent] = [];
    console.log("=========STUDENT " + (studentIndex +1) + "==========");
    
    for (let quizzesIndex = 0; quizzesIndex < quizzesNumber; quizzesIndex++){
        let studentArray [studentIndex][quizzesIndex] = Number(prompt("Score for Quiz " + (quizzesIndex +1) + ": "));
        if (studentArray [studentIndex][quizzesIndex] < 0 || studentArray [studentIndex][quizzesIndex] > 100 || isNaN (studentArray [studentIndex][quizzesIndex]))
            console.log("INVALID INPUT!!!!!");
            process.exit(0);
        }
        sumOfStudent += studentArray[indexStudent][quizIndex]; 
    }
    averageOfStudent[indexStudent] = sumOfStudent / quizzesNumber;
}
let largest = average[0];
let largestIndex = 1;

for (let index = 1; index < average.length; index++){
  if (average[index] > largest){
    largest = average[index];
    largestIndex = index + 1;
  }
}
console.log("\n=========QUIZ GRADE REPORT=========\n");
console.log("----------------------------------------\n");

let header = "STUDENT\t";
for (let index = 1; index <= quizzesNumber; index++) {
  header += "\tQZ" + index;
}
header += "\tAVG";
console.log(header);

for (let index = 0; index < studentNumber; index++) {
  let row = "Student " + (index + 1);
  for (let quizzesScores = 0; quizzesScores < quizzesNumber; quizzesScores++) {
    row += "\t" + studentArray[index][quizzesScores];
  }
  row += "\t" + averageOfStudent[index].toFixed(1);
  console.log(row);
}

console.log("===================================================\n");

console.log("Quiz Averages: ");
for (let index = 1; index <= average.length; index++) {
  console.log("\tQZ" + index + ": " + average[index - 1].toFixed(1));
}

console.log("\nBest Quiz: ");
console.log("\tQZ" + largestIndex + " (" + largest.toFixed(1) + ")");

