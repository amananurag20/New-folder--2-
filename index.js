let balance=200000;
let price=40000

// Function to place an order
function placeOrder(product, payment) {
  console.log(`Placing order for ${product}...`);

  setTimeout(() => {
    let isPaymentDone=payment();   

    if(isPaymentDone){
      console.log(`Order for ${product} has been placed.`);
    }else{
       console.log("order have not placed")
    }
  }, 2000);
}

// Function to process payment
function processPayment() {
  if(balance<price){
    console.log("payment failed");
    return false;
  }else{
     console.log("payment successfull");
    return true;
  }
  
}

placeOrder("Laptop", processPayment);

//inversion of control