import { elContainer, elLoader, elTemplateCard } from "./html-selections.js";
import { toast } from "./toast.js";

function ui(cars) {
  elContainer.innerHTML = "";
  cars.forEach((element) => {
    const clone = elTemplateCard.content.cloneNode(true);
    const elTitle = clone.querySelector("h2");
    const elDescription = clone.querySelector("p");
    const elDeleteButton = clone.querySelector(".js-delete");

    elTitle.innerText = element.name;
    elDescription.innerText = element.description;
    elDeleteButton.dataset.id = element.id;

    elContainer.appendChild(clone);
  });

  elContainer.classList.remove("hidden");
}


function init() {
  elLoader.classList.remove("hidden"); 
  elContainer.classList.add("hidden");

  fetch("https://json-api.uz/api/project/fn43/cars")
    .then((res) => res.json())
    .then((res) => {
      ui(res.data);
    })
    .catch(() => {
      toast("Xatolik yuz berdi");
    })
    .finally(() => {
      elLoader.classList.add("hidden");
    });
}


function deleteCar(id) {
  fetch(`https://json-api.uz/api/project/fn43/cars/${id}`, {
    method: "DELETE",
  })
    .then((res) => res.json())
    .then((res) => {
      toast(res.message || "Mashina o‘chirildi");
      init();
    })
    .catch(() => {
      toast("Mashina o‘chirishda xato");
    });
}

init();

// CRUD 
elContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("js-delete")) {
    if (confirm("Rostan ham o‘chirmoqchimisiz?")) {
      e.target.innerText = "⏳";
      deleteCar(e.target.dataset.id);
    }
  }
});
