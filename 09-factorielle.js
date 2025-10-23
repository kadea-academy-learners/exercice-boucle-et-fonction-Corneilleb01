/*
  Énoncé :
  Écris une fonction `factorielle(n)` qui retourne la factorielle de `n`.
  - Si n est négatif ou invalide, retourner 0
  - Exemple : factorielle(5) => 120

  Signature attendue :
    function factorielle(n) -> number

  Placeholder : levée d'erreur pour indiquer que l'exercice doit être implémenté.
*/
  // Exercice non implémenté : calculer la factorielle de n
  // Placeholder neutre : retourne 0 pour indiquer non-implémentation
 
  function factorielle(n) {
  // Vérifie que n est un nombre entier positif ou nul
  if (typeof n !== 'number' || n < 0 || !Number.isInteger(n)) {
    return 0;
  }

  let resultat = 1;
  for (let i = 2; i <= n; i++) {
    resultat *= i;
  }

  return resultat;
}

// Tests avec console.log
console.log(factorielle(5));  // 120
console.log(factorielle(0));  // 1
console.log(factorielle(-3)); // 0
console.log(factorielle(3.5));// 0
console.log(factorielle("a")); // 0


// Ne pas modifier la ligne ci-dessous
module.exports = { factorielle }
