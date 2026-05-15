let dailyTransactions = [
  1042,
  8922,
  3301,
  5510,
  7719,
  9920
];

let fraudID = 5510;


// INCLUDES
let hasFraud = dailyTransactions.includes(fraudID);

console.log("Fraud Found:", hasFraud);


// INDEXOF
if (hasFraud) {

  let fraudIndex =
    dailyTransactions.indexOf(fraudID);

  console.log("Fraud Index:", fraudIndex);

}


// SLICE
let lastThreeTransactions =
  dailyTransactions.slice(-3);

console.log(
  "Last Three Transactions:",
  lastThreeTransactions
);


// SPLICE
let removeIndex =
  dailyTransactions.indexOf(fraudID);

if (removeIndex !== -1) {

  dailyTransactions.splice(removeIndex, 1);

}

console.log(
  "Updated Transactions:",
  dailyTransactions
);


// FOREACH
dailyTransactions.forEach(transaction => {

  console.log(`Transaction ${transaction} cleared.`);

});