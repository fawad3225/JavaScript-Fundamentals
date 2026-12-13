/*----1. Find an average of an array ----*/
let marks = [85, 97, 44, 37, 76, 60];
let sum = 0;
for (let index = 0; index < marks.length; index++) {
  const element = marks[index];
  sum = sum + element;
}
console.log(sum);
let average = sum / marks.length;
console.log(`Average = ${average}`);

/*------2.for a given array apply an offer and change array to new array*/
let prices = [250, 645, 300, 900, 50];

for (let index = 0; index < prices.length; index++) {
  let offer = (10 * prices[index]) / 100;
  const element = prices[index] - offer;
  console.log(element);
}

/*3.Find even and odd numbers*/
let numbers = [12, 7, 9, 20, 33, 44, 51, 60];
for (let index = 0; index < numbers.length; index++) {
  const element = numbers[index];
  if (element % 2 === 0) {
    console.log(`${element} is even number`);
  } else {
    console.log(`${element} is an odd number`);
  }
}


