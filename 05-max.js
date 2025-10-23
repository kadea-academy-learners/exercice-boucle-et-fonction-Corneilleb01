/*
  Énoncé :
  Crée une fonction `max(a, b)` qui retourne :
    - le plus grand des deux nombres
    - la chaîne "Les deux nombres sont égaux" si les deux sont identiques
    - null si un argument n'est pas un nombre valide

  Signature attendue :
    function max(a, b) -> number | string | null

  Placeholder : levée d'erreur pour indiquer que l'exercice doit être implémenté.
*/
  // Exercice non implémenté : retourner le plus grand ou un message si égaux
  // Placeholder neutre : retourne null pour indiquer non-implémentation
  
function max(a, b) {
  // Vérifier que les deux arguments sont des nombres valides
  if (typeof a !== "number" || typeof b !== "number") {
    return null;
  }

  // Vérifier si les deux nombres sont égaux
  if (a === b) {
    return "Les deux nombres sont égaux";
  }

  // Retourner le plus grand
  return a > b ? a : b;
}

//Exemples d'utilisation
console.log(max(5, 10)); // 10
console.log(max(7, 7));  // Les deux nombres sont égaux
console.log(max(4, "abc")); // null


// Ne pas modifier la ligne ci-dessous
module.exports = { max }
