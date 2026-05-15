let branchA = ["Alice", "Bob"];

let branchB = ["Charlie", "Diana"];


// CONCAT
let allCustomers = branchA.concat(branchB);

console.log("All Customers:", allCustomers);


// FLAT
let messyData = [
  ["Eve", "Frank"],
  ["Grace"],
  ["Hank", "Ivy"]
];

let flatData = messyData.flat();

console.log("Flattened Data:", flatData);


// SORT & REVERSE
flatData.sort();

flatData.reverse();

console.log("Z to A Order:", flatData);


// JOIN
let welcomeBanner =
  allCustomers.join(" - ");

console.log("Welcome Banner:", welcomeBanner);


// FILL
let tellerWindows =
  new Array(5).fill("Closed");

console.log("Teller Windows:", tellerWindows);