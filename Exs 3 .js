//-----KGL Analytics and Reporting System-----//

// 1. Array of procurement records
const procurementRecords = [
  {
    id: 1,
    dealerName: "Ali Traders",
    produceType: "Beans",
    tonnageInKgs: 1200,
    costInUgx: 6600000,
    procurementDate: new Date("2025-01-10")
  },
  {
    id: 2,
    dealerName: "Green Farm Ltd",
    produceType: "Maize",
    tonnageInKgs: 800,
    costInUgx: 3840000,
    procurementDate: new Date("2025-01-12")
  },
  {
    id: 3,
    dealerName: "AgroLink",
    produceType: "G-nuts",
    tonnageInKgs: 1500,
    costInUgx: 10800000,
    procurementDate: new Date("2025-01-14")
  },
  {
    id: 4,
    dealerName: "Sunrise Dealers",
    produceType: "Soybeans",
    tonnageInKgs: 2000,
    costInUgx: 11600000,
    procurementDate: new Date("2025-01-15")
  },
  {
    id: 5,
    dealerName: "Village Co-op",
    produceType: "Cow peas",
    tonnageInKgs: 600,
    costInUgx: 3600000,
    procurementDate: new Date("2025-01-17")
  },
  {
    id: 6,
    dealerName: "Harvest Line",
    produceType: "Beans",
    tonnageInKgs: 1000,
    costInUgx: 5500000,
    procurementDate: new Date("2025-01-18")
  }
];


// 2. Use map() to add costPerKg
const recordsWithCostPerKg = procurementRecords.map(record => {
  return {
    ...record,
    costPerKg: record.costInUgx / record.tonnageInKgs
  };
});

console.log("Records with cost per kg:", recordsWithCostPerKg);


// 3. Use filter() to get records with tonnage >= 1000
const filteredRecords = procurementRecords.filter(
  record => record.tonnageInKgs >= 1000
);

console.log("Filtered records (>= 1000kg):", filteredRecords);
console.log("Number of qualifying records:", filteredRecords.length);


// 4. Use reduce() to calculate totals
const totals = procurementRecords.reduce(
  (accumulator, record) => {
    accumulator.totalTonnage += record.tonnageInKgs;
    accumulator.totalCost += record.costInUgx;
    return accumulator;
  },
  { totalTonnage: 0, totalCost: 0 }
);

console.log(`Total tonnage procured: ${totals.totalTonnage} Kgs`);
console.log(`Total procurement cost: UGX ${totals.totalCost}`);


// 5. getUniqueDealers Function //
// Function to get unique dealer names
function getUniqueDealers(procurementArray) {
  const dealerSet = new Set(procurementArray.map(record => record.dealerName));
  return Array.from(dealerSet); // Convert Set back to array
}

// Test with your procurementRecords array
const uniqueDealers = getUniqueDealers(procurementRecords);
console.log("Unique dealer names:", uniqueDealers);


// 6. Authorized Roles Check //

// Create a Set of authorized roles
const authorizedRoles = new Set(["Manager", "Director"]);

// Function to check if a role is authorized
function isAuthorizedForProcurement(userRole) {
  return authorizedRoles.has(userRole);
}

// Test the function
console.log(isAuthorizedForProcurement("Manager"));      // true
console.log(isAuthorizedForProcurement("Director"));     // true
console.log(isAuthorizedForProcurement("Sales Agent"));  // false
console.log(isAuthorizedForProcurement("Clerk"));        // false

// 7. Create the Map //
const kglPriceList = new Map([
  ["Beans", 5500],
  ["Grain Maize", 4800],
  ["Cow peas", 6000],
  ["G-nuts", 7200],
  ["Soybeans", 5800]
]);

console.log("Price list Map created:", kglPriceList);

// 8. Function to Calculate Sale Total //
function calculateSaleTotal(produceName, tonnageInKgs) {
  const pricePerKg = kglPriceList.get(produceName);
  
  if (pricePerKg === undefined) {
    return "Price not found";
  }

  return pricePerKg * tonnageInKgs;
}

// Test examples
console.log(calculateSaleTotal("Beans", 1000));        // 5,500,000
console.log(calculateSaleTotal("G-nuts", 500));        // 3,600,000
console.log(calculateSaleTotal("Maize", 200));         // "Price not found"


// 9. Loop over Map and find highest price //
// Loop through the Map
for (let [produce, price] of kglPriceList) {
  console.log(`Produce: ${produce}, Price per Kg: ${price} UgX`);
}

// Find highest price using reduce on Map values
const pricesArray = Array.from(kglPriceList.values());
const highestPrice = pricesArray.reduce((max, price) => (price > max ? price : max), 0);

console.log(`Highest price in the list: ${highestPrice} UgX`);
