/*
  Énoncé :
  Crée une fonction `maxDeTrois(a, b, c)` qui :
    - retourne "Les trois nombres sont égaux" si les trois valeurs sont identiques
    - retourne le plus grand des trois sinon
    - retourne null si le nombre d'arguments est incorrect ou si un argument n'est pas un nombre

  Signature attendue :
    function maxDeTrois(a, b, c) -> number | string | null

  Placeholder : levée d'erreur pour indiquer que l'exercice doit être implémenté.
*/
  // Placeholder neutre : retourne null pour indiquer non-implémentation

function maxDeTrois(a, b, c) {
  // Vérifie que tous les arguments sont passés et sont des nombres
  if (arguments.length !== 3 || typeof a !== 'number' || typeof b !== 'number' || typeof c !== 'number') {
    return null;
  }

  // Vérifie si les trois nombres sont égaux
  if (a === b && b === c) {
    return "Les trois nombres sont égaux";
  }

  // Retourne le plus grand des trois
  let max = a;
  if (b > max) max = b;
  if (c > max) max = c;

  return max;
}
// Test de la fonction
console.log(maxDeTrois(4, 4, 4));       // "Les trois nombres sont égaux"
console.log(maxDeTrois(5, 2, 9));       // 9
console.log(maxDeTrois(7, "a", 3));     // null
console.log(maxDeTrois(1, 2));          // null

// Ne pas modifier la ligne ci-dessous
module.exports = { maxDeTrois };
