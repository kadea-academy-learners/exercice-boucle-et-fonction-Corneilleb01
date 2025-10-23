/*
  Énoncé :
  Écris une fonction nommée `multiplication(a, b)` qui retourne le résultat de a * b.

  Signature attendue :
    function multiplication(a, b) -> number

  Placeholder : levée d'erreur pour indiquer que l'exercice doit être implémenté.
*/
function multiplication(a, b) {
  console.log (typeof a, typeof b);
  if (typeof a == "number" && typeof b == "number") {
    return a * b;
  }
  return undefined;
}
console.log(multiplication (10, "5"))
  

// Ne pas modifier la ligne ci-dessous
module.exports = { multiplication }
