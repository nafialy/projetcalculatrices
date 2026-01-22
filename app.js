const touches = [...document.querySelectorAll('.button')];
console.log (touches);
const ecran = document.querySelector(".ecran");
console.log(ecran);
let calcul = "";

touches.forEach(button => {
  button.addEventListener("click", () => {
    const valeur = button.textContent;
    const action = button.dataset.action;

    if (valeur === "AC") {
      calcul = "";
      ecran.value = "";
      return;
    }

    if (button.classList.contains("backspace")) {
      calcul = calcul.slice(0, -1);
      ecran.value = calcul;
      return;
    }

    if (valeur === "=") {
      calcul = eval(calcul);
      ecran.value = calcul;
      return;
    }

    calcul += valeur;
    ecran.value = calcul;
  });
});