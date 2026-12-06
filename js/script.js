/*const liste = document.querySelectorAll(".liste li");
console.log(liste);
liste.textContent = `Il y a ${liste.length} éléments dans la barre de navigation`;

liste.forEach(function (liste, index) {
    console.log(index)
    console.log(liste.textContent)
});

const element = liste[1];
element.classList.toggle("navigation");
console.log(liste[1].classList.contains("navigation"));

/*Ajouter un lien dans le footer*/
/*const grace = document.querySelector(".A");

console.log(grace.getAttribute("href"));

console.log(grace.setAttribute("href", "https://cnrada.org/fiche-technique/fiche-technique-de-la-tomate"));
grace.setAttribute("target", "_blank");
grace.setAttribute("rel", "noopener noreferrer");

const gady = document.querySelector(".B");

console.log(gady.getAttribute("href"));
console.log(gady.setAttribute("href", "https://openknowledge.fao.org/server/api/core/bitstreams/f65c83bb-f7f5-42cb-b3ae-e14b49e7abfb/content"));
gady.setAttribute("target", "_blank");
gady.setAttribute("rel", "noopener noreferrer");*/


const texte = document.querySelector(".texte");

// Le texte est invisible au départ
texte.style.opacity = "0";
texte.style.transform = "translateY(50px)";
texte.style.transition = "opacity 2s ease, transform 2s ease";

// Apparition progressive du texte
setTimeout(function() {
    texte.style.opacity = "1";
    texte.style.transform = "translateY(0)";
}, 500);

 /* ----------------------------------------------------------
     6. PAGE ACCUEIL – Liste déroulante des étapes (select.etape)
        Choisir une étape ouvre directement la section dans menu.html
     ---------------------------------------------------------- */
  const selectEtape = document.querySelector(".etape");
  if (selectEtape) {
    selectEtape.addEventListener("change", () => {
      if (selectEtape.value !== "") {
        window.location.href = "pages/menu.html#" + selectEtape.value;
      }
    });
  };

   /* ----------------------------------------------------------
     1. TOUTES LES PAGES – En-tête (header .logo)
        Le logo "tombe" doucement au chargement de la page
     ---------------------------------------------------------- */
  const logo = document.querySelector("header.logo figure");
  if (logo) {
    logo.style.opacity = "0";
    logo.style.transform = "translateY(-60px)";
    logo.style.transition = "opacity 1s ease, transform 1s ease";
    setTimeout(() => {
      logo.style.opacity = "1";
      logo.style.transform = "translateY(0)";
    }, 100);
  }

  


  

