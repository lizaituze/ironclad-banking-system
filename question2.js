function processLoans(scores) {

  // FILTER
  let eligible = scores.filter(score => score > 700);

  console.log("Eligible Scores:", eligible);


  // MAP
  let adjustedScores = scores.map(score => score + 20);

  console.log("Adjusted Scores:", adjustedScores);


  // REDUCE
  let totalScores = scores.reduce(
    (total, score) => total + score,
    0
  );

  console.log("Total Scores:", totalScores);


  // SOME
  let hasPerfectScore = scores.some(
    score => score === 900
  );

  console.log("Has Perfect Score:", hasPerfectScore);


  // EVERY
  let meetsMinimum = scores.every(
    score => score >= 400
  );

  console.log("All Meet Minimum:", meetsMinimum);


  // FIND
  let riskyScore = scores.find(
    score => score < 500
  );

  console.log("First Risky Score:", riskyScore);


  // FINDINDEX
  let riskyIndex = scores.findIndex(
    score => score < 500
  );

  console.log("Risky Score Index:", riskyIndex);

}


// TEST
processLoans([650, 800, 500, 720, 410, 900]);