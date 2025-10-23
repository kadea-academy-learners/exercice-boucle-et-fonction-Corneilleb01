/*
  Énoncé :
  Écrire une fonction `somme(n)` qui retourne la somme des entiers de 1 à n inclus.
  - Exemple : somme(4) => 10
  - Si n est négatif ou invalide, la fonction doit retourner 0

  Signature attendue :
    function somme(n) -> number

  Placeholder : levée d'erreur pour indiquer que l'exercice doit être implémenté.
*/
  // Exercice non implémenté : retourner la somme de 1 à n
  // Placeholder neutre : retourne 0 pour indiquer non-implémentation

function somme(n) {
  if (typeof n !== 'number' || n < 1) {
    return 0;
  }

  let total = 0;
  for (let i = 1; i <= n; i++) {
    total += i;
  }

  return total;
}

// Tests avec console.log pour afficher le résultat
console.log(somme(4));    // 10
console.log(somme(10));   // 55
console.log(somme(-3));   // 0
console.log(somme("abc")); // 0
  
// Ne pas modifier la ligne ci-dessous
module.exports = { somme }
