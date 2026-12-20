// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);

const leftover = bill % friends;
const share = (bill - leftover) / friends;
const canPay = wallet >= share && bill > 0;
const isBill87 = bill === 87;
const ten = Number("ten"); // Number("ten") returns NaN because "ten" is not a numeric string.
console.log("Bill:", bill);
console.log("Friends:", friends);
console.log("Each share:", share);
console.log("Leftover:", leftover);
console.log("Can everyone pay:", canPay);
console.log("Is bill 87:", isBill87);
console.log("Number ten:", ten);
const isEven = friends % 2 === 0;
console.log("Are friends even:", isEven);
