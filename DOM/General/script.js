//1. Using innerText
let divs = document.querySelectorAll(".box");
// divs[0].innerText = "New Box1";
// divs[1].innerText = "New Box2";
// divs[2].innerText = "New Box3";
let idx = 1;
for (const div of divs) {
  console.log(div);

  div.innerText = ` New Box ${idx}`;
  idx++;
}

//2. Using getAttribute
let para = document.querySelector("p");
console.log(para);
console.log(para.getAttribute("id"));

let box = document.querySelector("div");
console.log(box.getAttribute("class"));

//3. Using NodeStyle
let div = document.querySelector("div");
div.style.backgroundColor = "blue";

//4. Inserting and Deleting Elements
let newBtn = document.createElement("button");
newBtn.innerText = "Click Me";
newBtn.style.backgroundColor = "red";
newBtn.style.color = "white";
newBtn.style.marginLeft = "20px";
console.log(newBtn);

// let box1 = document.querySelector("div");
// box1.before(newBtn);
document.querySelector("body").prepend(newBtn);

//5. Adding newClass using ClassList
let par = document.querySelector(".para2");
par.classList.add(".newPara");
