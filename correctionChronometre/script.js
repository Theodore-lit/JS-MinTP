function reverse(str) {
  let newStr = str.split("");
  let tabReverse = [];
  newStr.forEach((element) => {
    tabReverse.unshift(element);
  });
  return tabReverse.join("");
}
console.log(reverse("about"));

/**
 * Si l'on énumère tous les nombres naturels inférieurs à 10 qui sont des multiples de 3 ou de 5, on obtient 3, 5, 6 et 9. La somme de ces multiples est 23.

Terminez la solution de sorte qu'elle renvoie la somme de tous les multiples de 3 ou de 5 inférieurs au nombre passé en paramètre.

De plus, si le nombre est négatif, renvoyez 0.

Remarque : Si un nombre est un multiple à la fois de 3 et de 5, ne le comptez qu'une seule fois .
 */

function solution(number) {
  let counter = 0;
  for (let i = 0; i < number; i++) {
    i % 3 == 0 && i % 5 == 0
      ? console.log("a")
      : i % 3 == 0
      ? console.log("b")
      : i % 5 == 0
      ? console.log("c")
      : console.log("f");
    // if (i % 3 == 0 && i % 5 == 0) counter++;
    // else if (i % 3 == 0) counter++;
    // else if (i % 5 == 0) counter++;
  }
  return counter;
}
console.log(solution(10));

