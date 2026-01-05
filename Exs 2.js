// kgl_functions.js

//-----KGL Inventory Processing System-----//

function calculateProcurementCost(tonnageInKg, pricePerKg) {
  // Validate inputs
  if (
    typeof tonnageInKg !== "number" ||
    typeof pricePerKg !== "number" ||
    tonnageInKg < 0 ||
    pricePerKg < 0
  ) {
    return "Invalid input";
  }

  // Calculate total cost
  return tonnageInKg * pricePerKg;
}

// Example test
// console.log(calculateProcurementCost(1000, 5)); // 5000
// console.log(calculateProcurementCost(-1000, 5)); // "Invalid input"


//2, An Arrow Function //

const validateBuyerName = (buyerName) => {
  return typeof buyerName === "string" && buyerName.trim().length >= 2;
};

// Example tests
// console.log(validateBuyerName("Ali"));   // true
// console.log(validateBuyerName("A"));     // false
// console.log(validateBuyerName(""));      // false
// console.log(validateBuyerName("  "));    // false


//3,//
function checkUserAuthorization(role) {
  switch (role) {
    case "Manager":
      return "procurement_and_sales";

    case "Sales Agent":
      return "sales_only";

    case "Director":
      return "view_aggregations";

    default:
      return "unauthorized";
  }
}

// Example tests
// console.log(checkUserAuthorization("Manager"));      // procurement_and_sales
// console.log(checkUserAuthorization("Sales Agent"));  // sales_only
// console.log(checkUserAuthorization("Director"));     // view_aggregations
// console.log(checkUserAuthorization("Cleaner"));      // unauthorized



//4,//

function createSalesRecord(produceName, tonnage, buyerName, amountPaid) {
  return {
    id: Math.floor(1000 + Math.random() * 9000), // random number between 1000–9999
    produceName: produceName,
    tonnageInKgs: tonnage,
    buyerName: buyerName,
    amountPaid: amountPaid,
    saleDate: new Date(),
    isCreditSale: false
  };
}

// Example test
// console.log(createSalesRecord("Beans", 500, "John Doe", 250000));


// 5, Create a sales record using test data
const salesRecord = createSalesRecord("Beans", 600, "Ali Hassan", 300000);

// Add new property using dot notation
salesRecord.branch = "Maganjo";

// Modify existing property
sales


// 6, for...in loop //
for (let property in salesRecord) {
  console.log(`Property: ${property}, Value: ${salesRecord[property]}`);
}


// ------Loop Implementation and Data Processing------//
let weeklyTonnage = [1200, 1500, 980, 2000, 1100, 1800, 1300];

//7, Calculate total tonnage for the week//
let totalTonnage = 0;
for (let tonnage of weeklyTonnage) {
  totalTonnage += tonnage;
}

// Calculate average daily tonnage
let averageTonnage = totalTonnage / weeklyTonnage.length;

// Log results
console.log("Total tonnage for the week:", totalTonnage);
console.log("Average daily tonnage:", averageTonnage);



// 8, Create sales records //
// Create an array of sales records
let salesRecords = [
  createSalesRecord("Beans", 500, "Ali Hassan", 200000),
  createSalesRecord("Maize", 800, "John Doe", 350000),
  createSalesRecord("G-nuts", 300, "Mary Jane", 180000),
  createSalesRecord("Soybeans", 1000, "Peter Kim", 500000),
  createSalesRecord("Cow peas", 600, "Sarah Lee", 260000)
];

// Manually mark some sales as credit sales
salesRecords[1].isCreditSale = true;
salesRecords[3].isCreditSale = true;

// Count credit sales
let creditSalesCount = 0;

for (let sale of salesRecords) {
  if (sale.isCreditSale !== true) {
    continue; // skip non-credit sales
  }
  creditSalesCount++;
}

console.log(`Total credit sales: ${creditSalesCount}`);


// 9, Stock Check Using for loop and break //
let inventory = [
  { name: "Beans", tonnage: 500 },
  { name: "Maize", tonnage: 0 },
  { name: "G-nuts", tonnage: 300 }
];

for (let i = 0; i < inventory.length; i++) {
  if (inventory[i].tonnage === 0) {
    console.log(`Manager Alert: ${inventory[i].name} is out of stock`);
    break; // exit loop immediately
  }
}
