function validateBankPassword(password) {

  let hasEnoughCharacters =
    password.length >= 8;

  let containsPassword =
    password.toLowerCase().includes("password");

  let hasVowel =
    /[aeiou]/i.test(password);


  if (
    hasEnoughCharacters &&
    !containsPassword &&
    hasVowel
  ) {

    return "Access Granted";

  } else {

    return "Access Denied";

  }

}


// TEST PASSWORDS
console.log(
  validateBankPassword("SecureBank123")
);

console.log(
  validateBankPassword("password123")
);



function generateYearlyReport(
  startYear,
  endYear
) {

  for (
    let year = startYear;
    year <= endYear;
    year++
  ) {

    // LEAP YEAR
    if (
      (year % 4 === 0 &&
        year % 100 !== 0) ||
      year % 400 === 0
    ) {

      console.log(
        `Year ${year} is a special audit year.`
      );

    }


    // DECADE
    if (year % 10 === 0) {

      console.log(
        `${year} - Decade Anniversary`
      );

    }

    // 5 YEAR
    else if (year % 5 === 0) {

      console.log(
        `${year} - 5 Year Anniversary`
      );

    }

  }

}


// TEST REPORT
generateYearlyReport(2020, 2030);