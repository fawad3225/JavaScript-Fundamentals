let head1 = document.getElementById("head1");
let para = document.querySelector("p");
let btn = document.querySelector("button");

btn.addEventListener("click", function () {
  head1.innerText = "Welcome to JavaScript";

  para.innerText = "I can manipulate HTML using JavaScript!";
});
