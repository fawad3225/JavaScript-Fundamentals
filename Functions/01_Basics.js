/* --------------- Starting Basics --------------- */

// Task 1: Create a Funtion name makeTea that prints "Making Green Tea"
function makeTea(typeofTea) {
  return `Making ${typeofTea}`;
}
let teaOrder = makeTea("Green Tea");
// console.log(teaOrder);

// Task 2: Calling one function within another funtion and returning the result
function orderTea(teaType) {
  function confirmOrder() {
    return `Order confirmed for Chai`;
  }
  return confirmOrder();
}
// console.log(orderTea("Black Tea"));

function Sum(a, b) {
  s = a + b;
  return s;
}
let result = Sum(18, 19);
console.log(result);

const ArrowSum = (a, b) => {
  console.log(a + b);
};

function MyFunction(str) {
  let count = 0;
  for (const char of str) {
    if (
      char === "a" ||
      char === "e" ||
      char === "i" ||
      char === "0" ||
      char === "u"
    ) {
      count++;
    }
  }
  console.log(count);
}

MyFunction("Fawad");

// console.log("abc".toUpperCase());

let arr = [1, 2, 3, 4];
let newArr = arr.map((val) => {
  return val * val;
});

console.log(newArr);
