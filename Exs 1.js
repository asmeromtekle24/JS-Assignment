// kgl_validation.js

// 1. Declare variables using appropriate keywords
const companyName = "Karibu Groceries LTD"; 
// Using const because the company name is unlikely to change.

const minimumTonnage = 1000; 
// Using const because the minimum tonnage is a fixed value for validation.

const isOperational = true; 
// Using const because the operational status is intended to be a constant for this context.

let managerName; 
// Using let because the manager name may be assigned later.

let closedBranches = null; 
// Using let because closed branches can change in the future.

/* 2. Use typeof to check and log the data type of each variable */
console.log("companyName:", typeof companyName); // string
console.log("minimumTonnage:", typeof minimumTonnage); // number
console.log("isOperational:", typeof isOperational); // boolean
console.log("managerName:", typeof managerName); // undefined
console.log("closedBranches:", typeof closedBranches); // object (null is considered object in JS)

/* 
3. Comments explaining the choice of let or const:
- const: used for values that should remain constant (companyName, minimumTonnage, isOperational)
- let: used for variables that can be reassigned or initialized later (managerName, closedBranches)
*/



// 4. Declare the variable with extra spaces and mixed capitalization
let dealerNameInput = " james BOND ";

// 5. Clean the dealer name

// Remove leading and trailing whitespace
let trimmedName = dealerNameInput.trim();

// Convert to proper title case
let cleanDealerName = trimmedName
  .toLowerCase()
  .split(" ")
  .map(word => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");

// Log using template literal
console.log(`Cleaned Dealer Name: ${cleanDealerName}`);


// 6. Validation check

if (cleanDealerName.length >= 2 && cleanDealerName !== "") {
  console.log("Valid dealer name");
} else {
  console.log("Invalid dealer name");
}


//Part C,  Procurement record variables //
let userRole = 'Sales Agent';
let procurementTonnage = 1500;
let produceType = 'Beans';
let costInUgx = '50000';

// Convert cost to Number
let costNumber = Number(costInUgx);

// Rule implementation using if...else if...else
if (userRole === 'Sales Agent') {
  console.error('Error: Sales Agents are not allowed to record produce entries.');
} else if (procurementTonnage < 1000) {
  console.error('Error: Procurement tonnage must be at least 1000kg.');
} else if (costNumber < 10000) {
  console.error('Error: Cost must be at least 5 digits (>= 10000 UGX).');
} else {
  console.log('All procurement rules passed.');
}

// Rule 9: Logical AND (&&) check
if (procurementTonnage >= 1000 && costNumber >= 10000) {
  console.log('Procurement record valid');
} else {
  console.log('Procurement record invalid');
}


// Part D, 10. Create an array with five types of produce //
let kglProduce = ['Beans', 'Grain Maize', 'Cow peas', 'G-nuts', 'Soybeans'];

// 11. Array operations

// Add a new produce type "Green Peas" to the end
kglProduce.push('Green Peas');

// Remove the first item (simulate oldest stock sold)
kglProduce.shift();

// Check if "G-nuts" exists in the array
let hasGnuts = kglProduce.includes('G-nuts');
console.log('Does G-nuts exist?', hasGnuts);

// Log the final array and its length
console.log('Final kglProduce array:', kglProduce);
console.log('Array length:', kglProduce.length);

// 12. Merge with another branch's produce
let branch2Produce = ['Maize', 'Beans'];
let allProduce = kglProduce.concat(branch2Produce);

console.log('All produce:', allProduce);
