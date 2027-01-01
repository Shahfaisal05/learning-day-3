function addNumbers (num1 , num2) {
 return num1 + num2;
}
console.log(addNumbers (10 , 20));

function findLargeNumber (num1 , num2) {
    if (num1 >num2) {
        return num1;
    } else {
        return num2;
    }
}
console.log(findLargeNumber (20, 30) );

function totalBill(amount , tax) {
    let bill = amount + (amount * tax / 100)
    return bill;
}
console.log(totalBill (500 , 17));