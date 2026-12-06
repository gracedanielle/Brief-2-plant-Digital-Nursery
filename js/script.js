/*const selectElement = document.querySelector(".etape");
const result = document.querySelector(".result");

selectElement.addEventListener("change", (event) => {
    result.textContent = `Vous avez choisi ${event.target.value}`
});
console.log(target.value);

document.getElementById("demo").innerHTML = "#choixmenu.html" + window.location.href;*/

const liste = document.querySelectorAll(".liste li");
console.log(liste);
liste.textContent = `Il y a ${liste.length} éléments dans la barre de navigation`;

liste.forEach(function (liste, index) {
    console.log(index)
    console.log(liste.textContent)
});

const element = liste[1];
element.classList.toggle("navigation");
console.log(liste[1].classList.contains("navigation"));

const grace = document.querySelector(".A");
console.log(grace.setAttribute("href", "https://cnrada.org/fiche-technique/fiche-technique-de-la-tomate"));
grace.setAttribute("target","_blank");
grace.setAttribute("rel", "noopener noreferrer");

const gady = document.querySelector(".B");
console.log(gady.setAttribute("href", "https://openknowledge.fao.org/server/api/core/bitstreams/f65c83bb-f7f5-42cb-b3ae-e14b49e7abfb/content"));
gady.setAttribute("target","_blank");
gady.setAttribute("rel", "noopener noreferrer");

