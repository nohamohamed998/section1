// task 1

const products = {
    1: "Laptop",
    2: "Phone",
    3: "Tablet"
};

function getProduct(id) {
    return new Promise(function (resolve, reject) {
        if (products[id]) {
            resolve(products[id]);
        } else {
            reject("Product not found");
        }
    });
}

getProduct(2)
    .then(function (product) {
        console.log(product);
    })
    .catch(function (error) {
        console.log(error);
    });


    //task 2


    function calculateShipping(weight) {
    return new Promise(function (resolve, reject) {

        if (weight > 0) {
            resolve("Shipping cost: " + weight * 5);
        } else {
            reject("Invalid weight");
        }

    });
}

calculateShipping(10)
    .then(function (cost) {
        console.log(cost);
    })
    .catch(function (error) {
        console.log(error);
    });


    //task 3

function sendVerificationEmail(email) {

    return new Promise(function (resolve, reject) {

        setTimeout(function () {
            console.log("Email sent successfully");
            resolve();
        }, 2000);

    });

}

async function registerUser(name, email) {

    try {

        if (!name || !email) {
            throw "Invalid data";
        }

        console.log("Sending verification email...");

        await sendVerificationEmail(email);

        console.log("User registered successfully");

    } catch (error) {

        console.log(error);

    }

}

registerUser("Noha", "noha@gmail.com");

// task 4

async function getUserProfile(id) {

    try {

        let response = await fetch("https://jsonplaceholder.typicode.com/users/" + id);

        if (!response.ok) {
            throw "User not found";
        }

        let user = await response.json();

        console.log("Name: " + user.name);
        console.log("Email: " + user.email);

    } catch (error) {

        console.log(error);

    }

}

getUserProfile(1);

    