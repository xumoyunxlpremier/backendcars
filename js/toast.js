import { elToastContainer } from "./html-selections.js";

export function toast(text) {
  const li = document.createElement("li");
  li.className =
    `bg-gray-800
     text-white
      px-4 
      py-2 
      rounded-lg 
      shadow-lg 
      flex 
      justify-between
       items-center 
       animate-fade-in`;

  const p = document.createElement("p");
  p.innerText = text;

  const button = document.createElement("button");
  button.innerText = "✖";
  button.className =
    `ml-4
     bg-red-500
     hover:bg-red-600
      px-2 py-1 
    rounded text-xs 
    transition`;

  button.addEventListener("click", (e) => {
    e.target.parentElement.remove();
  });

  li.append(p, button);
  elToastContainer.appendChild(li);

  setTimeout(() => {
    li.remove();
  }, 3000);
}
