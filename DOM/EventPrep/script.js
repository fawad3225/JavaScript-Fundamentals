//1. Onclick
let btn1 = document.querySelector("#btn1");
btn1.onclick = () => {
  console.log(alert("Hello from JS"));
};

//2. Event Object
let btn2 = document.querySelector("#btn1");
btn2.onclick = (evt) => {
  console.log(evt);
  console.log(evt.target);
  console.log(evt.type);
};

//3. Event Listener
let head1 = document.querySelector("#head1");
btn2.addEventListener("click", function () {
  head1.innerText = "Hello I am Fawad, Full stack Developer";
});

let box = document.querySelector("#box");
box.addEventListener("mouseover", () => {
  box.style.backgroundColor = "green";
  box.style.borderRadius = "10px";
});
box.addEventListener("mouseout", () => {
  box.style.backgroundColor = "lightblue";
});

//Task: Create a toggle button that change screen to dark mode when clicked and to light
// mode when clicked agian
let body = document.querySelector("body");
let mode = document.querySelector("#modebtn");
let currMode = "light";

mode.addEventListener("click", () => {
  if (currMode === "light") {
    currMode = "dark";
    // body.style.backgroundColor = "black";
    // body.style.color = "white";
    body.classList.add("dark");
  } else {
    currMode = "light";
    // body.style.backgroundColor = "white";
    // body.style.color = "black";
    body.classList.add("light");
  }
});
