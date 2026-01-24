const touches = [...document.querySelectorAll('.button')];
console.log (touches);
const ecran = document.querySelector(".ecran");
console.log(ecran);
const historique = document.querySelector(".historique");

let calcul = "";

touches.forEach(button => {
  button.addEventListener("click", () => {
    const valeur = button.textContent;
    const action = button.dataset.action;

    if (valeur === "AC") {
      calcul = "";
      historique.innerHTML = "";
      ecran.value = "";
      return;
    }

    if (button.classList.contains("backspace")) {
      calcul = calcul.slice(0, -1);
      ecran.value = calcul;
      return;
    }

    if (valeur === "=") {
      const resultat= eval(calcul);
      historique.innerHTML +="<div>"+
      calcul +"=" + resultat + "</div>";
      calcul=resultat.toString();
      ecran.value = calcul;
      return;
    }
    calcul += valeur;
    ecran.value = calcul;
  });
});

document.addEventListener("keydown", (event) => {
  const touche = event.key;

  if (!isNaN(touche) || "+-*/.%".includes(touche)) {
    calcul += touche;
    ecran.value = calcul;
  }

  if (touche === "Enter") {
    try{
      const resultat = eval(calcul);

      historique.innerHTML +="<div>"+
      calcul +"=" + resultat + "</div>";
      calcul=resultat.toString();
      ecran.value = calcul;
      }catch{
       ecran.value = "Erreur";
        calcul = "";
      }
  }

  if (touche === "Backspace") {
    calcul = calcul.slice(0, -1);
    ecran.value = calcul;
  }

  if (touche === "Escape") {
    calcul = "";
    ecran.value = "";
  }
});