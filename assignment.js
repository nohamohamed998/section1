// challenge1: atm
let pin ="12345";
let enteredPin ="12345";
let balance =5000;
let operation = "withdraw";
let amount = 1000;
let newpin="123456";

if(enteredPin === pin){
    if(operation === "withdraw"){
        if(amount<=balance){
            balance -= amount;
            console.log("withdrawal successful");
            console.log("balance =" + balance);
        }else{
            console.log("not enough balance");
        }
    } else if(operation === "deposit"){
        if(amount>0){
            balance += amount;
            console.log("deposit successful");
            console.log("balance =" + balance);
        }
        else
        {
            console.log("invalid amount");
        }

     } else if(operation ==="check")
        {
            console.log(" current balance =" + balance);
        }
        else if(operation ==="change pin")
        {
            pin = newpin;
            console.log("pin changed successfully");
        }
        else
            {
                console.log("invalid operation");
            }
} else{
    console.log("wrong pin");
}





// challenge2: e -commerce


let customerName = "Noha";
let productCategory = "labtops";
let productPrice = 1000;
let quantity = 2;
let couponCode = "noha22";
let paymentMethod = "Visa";

let subtotal = productPrice * quantity;

let discount = 0;

if (productCategory == "labtops") {
    discount = subtotal * 0.10;
} else if (productCategory == "Clothes") {
    discount = subtotal * 0.20;
}

if (couponCode == "noha22") {
    discount = discount + 100;
}

if (paymentMethod == "Visa") {
    discount = discount + 50;
}

let finalPrice = subtotal - discount;

if (finalPrice < 0) {
    finalPrice = 0;
}

let vat = finalPrice * 0.14;
let total = finalPrice + vat;

console.log("Customer: " + customerName);
console.log("Subtotal = " + subtotal);
console.log("Discount = " + discount);
console.log("VAT = " + vat);
console.log("Total = " + total);



//challenge3

let studentName = "Noha";
let attendance = 90;
let midterm = 20;
let finalExam = 50;
let assignment = 20;
let tuitionPaid = true;

if (tuitionPaid == false) {
    console.log("You cannot view your result");
} else if (attendance < 75) {
    console.log("Failed because of attendance");
} else {
    let total = midterm + finalExam + assignment;

    console.log("Student: " + studentName);
    console.log("Total = " + total);

    if (total >= 90) {
        console.log("Grade: A");
        console.log("Outstanding Student");
    } else if (total >= 80) {
        console.log("Grade: B");
    } else if (total >= 70) {
        console.log("Grade: C");
    } else if (total >= 60) {
        console.log("Grade: D");
    } else {
        console.log("Grade: F");
    }

    if (total >= 60) {
        console.log("Status: Pass");
    } else {
        console.log("Status: Fail");
    }

    if (total >= 90) {
        console.log("Scholarship Eligible");
    }
}



