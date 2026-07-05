// query selector is used to select the first element that matches a specified CSS selector(s) in the document.
// or you can use class name to select the element.

let name = document.querySelector(".myName");
let linkEl= document.querySelector("a");
let imageEl=document.querySelector("img");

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
