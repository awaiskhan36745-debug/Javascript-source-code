// let promise1 = new Promise((resolve, reject) => {
//     console.log("Promise1 is pending");

//     setTimeout(() => {
//         console.log("Promise1 is fulfilled");
//         resolve(5);
//     }, 5000);
// });

// promise1
//     .then((value) => {
//         console.log(value);

//         let promise2 = new Promise((resolve, reject) => {
//             console.log("Promise2 is pending");

//             setTimeout(() => {
//                 console.log("Promise2 is fulfilled");
//                 resolve(value * 2);
//             }, 5000);
//         });

//         return promise2;
//     })
//     .then((result) => {
//         console.log(result);
//     })
//     .then((result)=>{
//         console.log("result");
        
//     })
//     .catch((error) => {
//         console.log(error);
//     });


// Step 1: Place Order
function placeOrder() {
    return new Promise((resolve, reject) => {
        console.log("🛒 Placing your order...");

        setTimeout(() => {
            resolve("Burger");
        }, 2000);
    });
}

// Step 2: Prepare Food
function prepareFood(food) {
    return new Promise((resolve, reject) => {
        console.log(`👨‍🍳 Preparing your ${food}...`);

        setTimeout(() => {
            resolve(food);
        }, 3000);
    });
}

// Step 3: Pack Food
function packFood(food) {
    return new Promise((resolve, reject) => {
        console.log(`📦 Packing your ${food}...`);

        setTimeout(() => {
            resolve(food);
        }, 2000);
    });
}

// Step 4: Deliver Food
function deliverFood(food) {
    return new Promise((resolve, reject) => {
        console.log(`🚚 Delivering your ${food}...`);

        setTimeout(() => {
            resolve(`🎉 Your ${food} has been delivered!`);
        }, 4000);
    });
}

// Promise Chaining
placeOrder()
    .then((food) => {
        console.log(`✅ Order placed: ${food}`);
        return prepareFood(food);
    })
    .then((food) => {
        console.log("✅ Food is ready");
        return packFood(food);
    })
    .then((food) => {
        console.log("✅ Food packed");
        return deliverFood(food);
    })
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.log("❌ Error:", error);
    });