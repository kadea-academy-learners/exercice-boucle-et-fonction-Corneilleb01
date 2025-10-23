/*
  Énoncé :
  Écris une fonction `estImpair(n)` qui retourne :
    - true si `n` est un entier impair
    - false si `n` est un entier pair
    - null pour les entrées non numériques ou invalides

  Signature attendue :
    function estImpair(n) -> boolean | null

  Placeholder : levée d'erreur pour indiquer que l'exercice doit être implémenté.
*/
  // Exercice non implémenté : vérifier si n est impair
  // Placeholder neutre : retourne null pour indiquer non-implémentation

  function estImpair(n) {
  // Vérifier si n est un nombre
  if (typeof n !== "number" || !Number.isInteger(n)) {
    return null; // entrée invalide
  }

  // Retourner true si impair, false si pair
  return n % 2 !== 0;
}

// Exemples d'utilisation
console.log(estImpair(0)); // false
console.log(estImpair(4)); // false
console.log(estImpair("abc")); // null
console.log(estImpair(3.5)); // null

  

// Ne pas modifier la ligne ci-dessous
module.exports = { estImpair };
