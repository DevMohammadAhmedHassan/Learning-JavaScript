// query selector is used to select the first element that matches a specified CSS selector(s) in the document.
// or you can use class name to select the element.

let name = document.querySelector(".myName");
let name2= document.querySelector(".name2");
let linkEl= document.querySelector("a");
let imageEl=document.querySelector("img");
let btnEl = document.querySelector(".resize-btn");

console.log(name);

// to change content
name.innerHTML = "Mohammad";
name.textContent = "Mohammad";


// to change attributes .setAttribute() method is used to set the value of an attribute on the specified element. If the attribute already exists, the value is updated; otherwise, a new attribute is added with the specified name and value.
linkEl.setAttribute(
  "href",
  "https://github.com/DevMohammadAhmedHassan?tab=overview&from=2026-07-01&to=2026-07-04",
);

imageEl.setAttribute(
  "src",
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRt07TxTiawXW8NplRHr0e3VyQFKKsYpLkS45P-0ZDKgw&s",
);


// to apply styles
name.style.color="red";
name.style.backgroundColor="yellow";
name.style.padding="20px";

// to apply style of a css file or to remove it
name2.classList.remove("test");
name2.classList.add('test');

// Event listener is used to handle events in JavaScript. It allows you to execute a function when a specific event occurs on an element, such as a click, hover, or keypress. addEventListener(type, fuction).

function resizeImage(){
  imageEl.style.width="500px";
  imageEl.style.height="500px";
  console.log("Button Clicked");
}

btnEl.addEventListener("click", resizeImage);