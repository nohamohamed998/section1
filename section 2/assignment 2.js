// online store

let orders = [
    { id: 1, status: "valid", stockAvailable: true, amount: 500 },
    { id: 2, status: "cancelled", stockAvailable: true, amount: 300 },
    { id: 3, status: "valid", stockAvailable: false, amount: 200 },
    { id: 4, status: "valid", stockAvailable: true, amount: 700 }
];

let totalRevenue = 0;
let successfulOrders = 0;
let processedOrders = 0;
let skipped = 0;
let stockFail = 0;

for (let i = 0; i < orders.length; i++) {

    if (orders[i].status != "valid" || orders[i].stockAvailable == false) {

        skipped++;

        if (orders[i].stockAvailable == false) {
            stockFail++;
        }

        if (skipped == 3 || stockFail == 3) {
            console.log("System stopped");
            break;
        }

    } else {

        totalRevenue = totalRevenue + orders[i].amount;
        successfulOrders++;
        processedOrders++;
        skipped = 0;
    }
}

console.log("Revenue = " + totalRevenue);
console.log("Success = " + successfulOrders);
console.log("Processed = " + processedOrders);



// problem 1 

function isSorted(arr) {
    for (let i = 0; i < arr.length - 1; i++) {
        if (arr[i] > arr[i + 1]) {
            return false;
        }
    }
    return true;
}

console.log(isSorted([1, 2, 3, 4]));
console.log(isSorted([1, 5, 3]));


// problem 2

function greaterThan(arr, value) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > value) {
            result.push(arr[i]);
        }
    }

    return result;
}

console.log(greaterThan([3, 8, 2, 10, 5], 5));