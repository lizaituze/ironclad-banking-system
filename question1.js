let balance = 1000;

let transactionHistory = [];

function atmTransaction(transactionType, amount) {

  if (transactionType === "Withdrawal") {

    if (amount > 0 && amount <= balance) {

      balance -= amount;

      transactionHistory.push(`Withdrawal: $${amount}`);

      console.log(`New Balance: $${balance}`);

    } else {

      console.log("Invalid withdrawal");

    }

  }

  else if (transactionType === "Deposit") {

    if (amount > 0) {

      balance += amount;

      transactionHistory.push(`Deposit: $${amount}`);

      console.log(`New Balance: $${balance}`);

    } else {

      console.log("Invalid deposit");

    }

  }

  else if (transactionType === "Undo") {

    let lastTransaction = transactionHistory.pop();

    if (lastTransaction) {

      if (lastTransaction.includes("Withdrawal")) {

        let amount = Number(lastTransaction.split("$")[1]);

        balance += amount;

      }

      else if (lastTransaction.includes("Deposit")) {

        let amount = Number(lastTransaction.split("$")[1]);

        balance -= amount;

      }

      console.log("Last transaction undone");

    } else {

      console.log("No transaction to undo");

    }

  }

  else if (transactionType === "Fee") {

    balance -= 10;

    transactionHistory.unshift("Maintenance Fee: $10");

    console.log("Maintenance fee applied");

  }

  if (transactionHistory.length > 5) {

    transactionHistory.shift();

  }

  console.log("Transaction History:", transactionHistory);

}


// TESTS
atmTransaction("Deposit", 200);

atmTransaction("Withdrawal", 100);

atmTransaction("Fee");

atmTransaction("Undo");