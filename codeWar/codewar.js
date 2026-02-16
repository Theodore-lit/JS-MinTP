// Le musée des choses incroyablement ennuyeuses
// Le musée des choses incroyablement ennuyeuses souhaite se débarrasser de certaines expositions. Miriam, l'architecte d'intérieur, élabore un plan pour retirer les pièces les plus ennuyeuses. Elle leur attribue une note, puis retire celle qui a obtenu la note la plus basse.

// Cependant, juste après avoir terminé d'évaluer toutes les expositions, elle doit partir pour une foire importante ; elle vous demande donc d'écrire un programme qui lui indique les notes des expositions après avoir retiré la moins bien notée. C'est compréhensible.

// Tâche
// Étant donné un tableau d'entiers, supprimez la plus petite valeur. Ne modifiez pas le tableau/la liste d'origine. S'il y a plusieurs éléments de même valeur, supprimez celui dont l'indice est le plus bas. Si le tableau/la liste est vide, retournez un tableau/une liste vide.

// Ne modifiez pas l'ordre des éléments restants.

// Exemples
// * Input: [1,2,3,4,5], output = [2,3,4,5]
// * Input: [5,3,2,1,4], output = [5,3,2,4]
// * Input: [2,2,1,2,1], output = [2,2,2,1]

function musee(arr) {
  let smallValue = arr[0];
  let index;
  for (let i in arr) {
    if (arr[i] < smallValue) {
      smallValue = arr[i];
      index = i;
    }
  }
  arr.splice(index, 1);
  return arr;
}
console.log(musee([1, 1, 3, 4, 5]));
console.log(musee([5, 3, 2, 1, 4]));
console.log(musee([2, 2, 1, 2, 1]));

// Dans ce petit exercice, on vous donne une chaîne de nombres séparés par des espaces, et vous devez renvoyer le nombre le plus élevé et le plus bas.

// Exemples
// highAndLow("1 2 3 4 5"); // return "5 1"
// highAndLow("1 2 -3 4 5"); // return "5 -3"
// highAndLow("1 9 3 4 -5"); // return "9 -5"
// Notes
// Tous les numéros sont valides Int32, il n'est pas nécessaire de les valider.
// Il y aura toujours au moins un nombre dans la chaîne d'entrée.
// La chaîne de sortie doit être composée de deux nombres séparés par un seul espace, le nombre le plus élevé étant affiché en premier.

function name(params) {}

// Dans ce kata, vous recevez le numéro de début et le numéro de fin d'une région et vous devez retourner le nombre de tous les nombres sauf ceux contenant un 5. Les numéros de début et de fin sont inclus.

// Exemples :

// 1,9 -> 1,2,3,4,6,7,8,9 -> Result 8
// 4,17 -> 4,6,7,8,9,10,11,12,13,14,16,17 -> Result 12
// Le résultat peut contenir des 5. ;-)
// Le nombre de départ sera toujours inférieur au nombre d'arrivée. Les deux nombres peuvent également être négatifs !

function dontGiveMeFive(start, end) {
  let tab = [];
  for (let i = start; i <= end; i++) {
    if (!(i % 5 == 0 && i % 2 !== 0)) {
      tab.push(i);
    }
  }
  console.log(tab);
  return tab.length;
}
console.log(dontGiveMeFive(4, 60));

// let num = 15;
// console.log(div)
// console.log();
// moins % 5 == div

function dontGiveMeFive(start, end) {
  // Condition pour exiger que le nombre start soit supérieure ou égale au nombre de end
  if (start >= end) return "Le début doit être inférieur à la fin";
  // initialisation dd'un tableau
  let tab = [];
  for (let index = start; index <= end; index++) {
    // Condition pour avoir les nombres sousforme de chaîne de caractères et sans le caractère 5
    if (!index.toString().includes("5")) {
      // Ajout au tableau
      tab.push(index);
    }
  }
  // la fonction retourne la taille du tableau
  return tab.length;
}

function dontGiveMeT(string) {
  let tab = [];
  string = string.toLowerCase().split(" ");
  for (let i of string) {
    if (!i.includes("t")) {
      tab.push(i);
    }
  }
  return tab.join(" ");
}

console.log(dontGiveMeT("Tomy est le père de tous les stars"));

// On vous donne une fonction qui prend un paramètre age(qui sera toujours un entier positif ) et qui fait ce qui suit :

// Si l'âge est 12inférieur ou égal à , ilreturn "You're a(n) kid"
// Si l'âge est compris entre 13et 17(inclus), ilreturn "You're a(n) teenager"
// Si l'âge est compris entre 18et 64(inclus), ilreturn "You're a(n) adult"
// Si l'âge est 65de ou plus, ilreturn "You're a(n) elderly"
// Votre tâche consiste à raccourcir le code au maximum. Veuillez noter que la soumission du code fourni ne fonctionnera pas car il est limité à 137 caractères .

// function describeAge(age) {
//   if (age <= 12) {
//     return "You're a(n) kid";
//   } else if (age >= 13 && age <= 17) {
//     return "You're a(n) teenager";
//   } else if (age >= 64) {
//     return "You're a(n) adult";
//   } else {
//     return "You're a(n) elderly";
//   }
// }

const mafunction =
  //  function describeAge(age){ return age<=12?"You're a(n) kid":age<=17?"You're a(n) teenager":age<=64?"You're a(n) adult":"You're a(n) elderly"};
  `describeAge=(a)=>{return "You're a(n)"+(a<=12?" kid":a<=17?" teenager":a<=64?" adult":" elderly")}`;
console.log(mafunction.length);

// Le tri à bulles est un algorithme de tri inefficace, mais simple à comprendre, et donc souvent enseigné dans les cours d'introduction à l'informatique comme exemple de mauvaise pratique. Il n'en reste pas moins correct, puisqu'il produit finalement une version triée de la liste originale une fois exécuté jusqu'à son terme.

// Au cœur du tri à bulles se trouve ce qu'on appelle un passage . Prenons un exemple pour illustrer son fonctionnement.

// Considérez la liste suivante :

// 9, 7, 5, 3, 1, 2, 4, 6, 8
// On commence le parcours en comparant les deux premiers éléments de la liste. Le premier élément est-il supérieur au second ? Si oui, on les échange. Puisque le premier élément 9est supérieur au second 7dans ce cas, on les échange pour obtenir le second 7, 9. La liste devient alors :

// 7, 9, 5, 3, 1, 2, 4, 6, 8
// Nous poursuivons ensuite le processus pour les 2e et 3e éléments, les 3e et 4e éléments… et ainsi de suite jusqu’aux deux derniers éléments. Une fois le traitement terminé, notre liste devient :

// 7, 5, 3, 1, 2, 4, 6, 8, 9
// Remarquez que la valeur la plus élevée 9est remontée à la fin de la liste. C'est précisément ainsi que le tri à bulles a été nommé.

// Tâche
// Étant donné un tableau d'entiers, votre fonction doit renvoyer un nouveau tableau équivalent à un parcours complet du tableau original. Votre fonction doit être pure, c'est-à-dire qu'elle ne doit pas modifier le tableau d'entrée.

function bulles(arr) {
  let newArr = [...arr];
  // arr.map((x) => {
  //   newArr.push(x);
  // });
  for (let i = 0; i < newArr.length; i++) {
    // for (let j = i+1; j < i+2; j++) {
    if (newArr[i] > newArr[i + 1]) {
      [newArr[i], newArr[i + 1]] = [newArr[i + 1], newArr[i]];
      // newArr.push(arr[i]);
    }
    // }
  }
  // console.log(arr);
  return newArr;
}
console.log(bulles([9, 7, 5, 3, 1, 2, 4, 6, 8]));

/**
 * Étant donné une chaîne de caractères et un tableau d'indices, réorganisez les caractères de la chaîne de sorte que chaque caractère soit placé à la position spécifiée par l'indice correspondant dans le tableau.

Exemple
input: "abcd", [0, 3, 1, 2]
output: "acdb"
Explication
Le caractère 'a'est placé à l'index 0.

Le caractère 'b'est placé à l'index 3.

Le caractère 'c'est placé à l'index 1.

Le caractère 'd'est placé à l'index 2.

Notes
La chaîne de caractères et le tableau auront la même longueur.

La chaîne contiendra des caractères valides (AZ, az ou 0-9) ;
le tableau contiendra des indices valides.
 */

function scramble(str, arr) {
  let newStr = str.split("");
  for (let i in arr) {
    if (arr[i] != str.indexOf(str[i])) {
      newStr.splice(arr[i], 1, str[i]);
    }
  }
  return newStr.join(""); // your code here
}

console.log(scramble("abcd", [0, 3, 1, 2]));

let tab = [1, 4, 6, 8];
tab.splice(2, 0, "b");
console.log(tab);

/**
 * Construisez une tour en forme de pyramide, sous forme de tableau/liste de chaînes de caractères, étant donné un entier positif number of floors. Un bloc de la tour est représenté par "*"le caractère.

Par exemple, une tour à 3plusieurs étages ressemble à ceci :

[
  "  *  ",
  " *** ", 
  "*****"
]
Et une tour à 6étages ressemble à ceci :

[
  "     *     ", 
  "    ***    ", 
  "   *****   ", 
  "  *******  ", 
  " ********* ", 
  "***********"
]
 */

// function towerBuilder(nFloors) {
//   let tower = [];
//   let stars = "";
//   let n = 1;
//   let space = nFloors / 2;
//   for (let index = 1; index <= nFloors; index++) {
//     // console.log((nFloors*2)-2);
//     let starsNumber = index * 2 - n;
//     while (space > 0) {
//       stars += " ";
//     }
//     while (starsNumber > 0) {
//       stars += "*";
//       starsNumber--;
//       n++;
//     }
//     while (space > 0) {
//       stars += " ";
//     }
//     tower.push(stars);
//   }
//   return tower;
// }
// console.log(towerBuilder(3));

function add(num1, num2) {
  let result = [];
  let max;
  let min;
  let n1 = String(num1).split("");
  let n2 = String(num2).split("");
  n1.length > n2.length ? ((max = n1), (min = n2)) : ((max = n2), (min = n1));
  let minIndex = min.length - 1;
  for (let i = max.length - 1; i >= 0; i--) {
    if (minIndex < 0) {
      minIndex = 0;
      min[minIndex] = 0;
    }
    console.log(minIndex);
    result.unshift(Number(max[i]) + Number(min[minIndex]));
    minIndex = minIndex - 1;
  }
  return Number(result.join(""));
}
console.log(add(16, 18));

/**
 * https://www.codewars.com/kata/5254ca2719453dcc0b00027d/train/javascript
 *Dans ce kata, votre tâche consiste à créer toutes les permutations d'une chaîne d'entrée non vide et à supprimer les doublons, le cas échéant.

Créez autant de « mélanges » que possible !

Exemples :

With input 'a':
Your function should return: ['a']

With input 'ab':
Your function should return ['ab', 'ba']

With input 'abc':
Your function should return ['abc','acb','bac','bca','cab','cba']

With input 'aabb':
Your function should return ['aabb', 'abab', 'abba', 'baab', 'baba', 'bbaa']
Remarque : L'ordre des permutations n'a pas d'impo
 */
function permutations(string) {
  return [];
}

/**
 * Tâche
Vous êtes le gérant d'un parc d'attractions ! Aujourd'hui, vous analysez les revenus générés par les différents produits alimentaires vendus dans votre parc. Tous les vendeurs peuvent indiquer le pourcentage de visiteurs qui consomment chaque produit qu'ils proposent. À partir de ces données, votre objectif est de déterminer le pourcentage minimal de visiteurs ayant acheté un produit auprès de chaque vendeur du parc.


Exemples
Imaginez que le parc ne propose qu'un seul aliment ( Popcorn). Si 76%des visiteurs achètent du popcorn, la réponse est évidente :
au minimum 76%ont certainement consommé tous les autres aliments puisqu'il n'y a qu'un seul produit à acheter.

Si le parc propose deux articles ( Hot Dogsun hot-dog et une barbe Cotton Candyà papa), et 50%que 1 % des visiteurs mangent un hot-dog et 50%1 % une barbe à papa, il serait facile d'affirmer que le pourcentage maximal de visiteurs ayant consommé les deux articles serait de 1 % 50%. Mais vous cherchez le pourcentage minimal , et il s'avère que ce pourcentage serait en réalité 0%de 1 % des visiteurs ayant consommé les deux articles, ce qui n'est peut-être pas si évident.

Dans un autre exemple, avec un menu plus large proposant désormais quatre plats :

Beignets 65%
Bretzel 80%
Pizza 80%
Glace90%
Le résultat serait que 15%tous les visiteurs aient mangé tous les plats.




Saisir
Un tableau ( array, list, tuple, ou vector) d'entiers (de longueur comprise entre 1à 10inclus).
Chaque nombre représente le pourcentage (de 0à 100inclus) de visiteurs ayant consommé un aliment particulier.


Sortir
Le pourcentage minimum de visiteurs ayant consommé tous les plats. Ce kata attend le retour d'une valeur entière.
 */
function minimumPercentage(foods) {
  let moins = (foods.length - 1) * 100;
  let sum = foods.reduce((acum, curr) => acum + curr, 0);
  let result = sum - moins;
  if (result < 0) result = 0;
  return result;
}
console.log(minimumPercentage([57, 82, 100, 71, 85]));

/**
Complétez la solution afin qu'elle divise la chaîne en sous-chaînes de deux caractères dans une liste ou un tableau (selon le langage utilisé). Si la chaîne contient un nombre impair de caractères, remplacez le deuxième caractère manquant de la dernière paire par un tiret bas (« _ »).
Examples:

* 'abc' =>  ['ab', 'c_']
* 'abcdef' => ['ab', 'cd', 'ef']
*/
function solution(str) {
  let solution = [];
  for (let i = 0; i < str.length; i += 2) {
    let two = str.slice(i, i + 2);
    if (two.length == 1) {
      two += "_";
    }
    solution.push(two);
  }
  return solution;
}
let s = "theodor";
console.log(solution(s));

/**
 * Vous analysez les journaux d'authentification. Chaque entrée de journal est une chaîne de caractères du type :

192.168.1.1 LOGIN_FAIL user=admin
192.168.1.1 LOGIN_SUCCESS user=admin
10.0.0.5 LOGIN_FAIL user=root
Une adresse IP est considérée comme suspecte si elle enregistre 3 échecs consécutifs ou plus sans succès entre-temps. Retournez la liste des adresses IP suspectes, triées par ordre alphabétique.

logs = [
    "192.168.1.1  user=admin",
    "192.168.1.1 LOGIN_FAIL user=admin",
    "192.168.1.1 LOGIN_FAIL user=root",
    "10.0.0.5 LOGIN_FAIL user=test",
    "10.0.0.5 LOGIN_SUCCESS user=test"
]
detect_brute_force(logs)  # ["192.168.1.1"]
L' 10.0.0.5adresse IP a connu une panne puis une réussite, ce qui a réinitialisé sa série. L' 192.168.1.1adresse IP a ensuite subi trois pannes consécutives : elle est identifiée comme suspecte. Veuillez répondre uniquement en fournissant la liste des adresses IP suspectes.

Une réussite remet à zéro le compteur d'échecs de cette adresse IP. Une liste vide renvoie une liste vide.

P.S. Vous n'avez pas besoin de valider les adresses IP.
 */

logs = [
  "101.63.17.16 LOGIN_FAIL user=test",
  "228.36.253.166 LOGIN_FAIL user=user",
  "223.215.48.171 LOGIN_SUCCESS user=root",
  "82.239.234.179 LOGIN_FAIL user=admin",
  "248.174.255.168 LOGIN_FAIL user=guest",
  "82.239.234.179 LOGIN_FAIL user=guest",
  "82.239.234.179 LOGIN_FAIL user=admin",
  "228.36.253.166 LOGIN_FAIL user=admin",
  "223.215.48.171 LOGIN_SUCCESS user=guest",
  "101.63.17.16 LOGIN_SUCCESS user=admin",
  "228.36.253.166 LOGIN_FAIL user=test",
  "248.174.255.168 LOGIN_FAIL user=user",
  "223.215.48.171 LOGIN_FAIL user=guest",
  "82.239.234.179 LOGIN_FAIL user=guest",
  "223.215.48.171 LOGIN_SUCCESS user=user",
  "248.174.255.168 LOGIN_FAIL user=test",
  "82.239.234.179 LOGIN_SUCCESS user=test",
  "248.174.255.168 LOGIN_SUCCESS user=guest",
  "248.174.255.168 LOGIN_FAIL user=user",
  "223.215.48.171 LOGIN_SUCCESS user=guest",
  "248.174.255.168 LOGIN_FAIL user=guest",
  "228.36.253.166 LOGIN_FAIL user=guest",
  "228.36.253.166 LOGIN_FAIL user=admin",
];
// [ '228.36.253.166', '248.174.255.168', '82.239.234.179' ]

function detectBruteForce(logs) {
  let user = [];
  let check = [];
  let result = [];

  logs.forEach((us) => {
    let u = us.split(" ");

    if (!user.includes(u[0])) {
      user.push(u[0]);
    }
    if (!us.includes("LOGIN_SUCCESS")) {
      check.push({ IP: u[0], failCompter: 1 });
    } else {
      check.push({ IP: u[0], failCompter: 0 });
    }
  });
  user.forEach((ip) => {
    let fail = 0;
    check.forEach((all) => {
      if (ip == all.IP && all.failCompter == 1) {
        fail += 1;
      } else if (ip == all.IP && all.failCompter == 0 && fail <= 2) {
        fail = 0;
      }
    });
    result.push({ IP: ip, tofaill: fail });
  });

  let solution = [];

  result.forEach((r) => {
    if (r.tofaill >= 3) {
      solution.push(r.IP);
    }
  });
  return solution.sort();
}

console.log(detectBruteForce(logs));

/**
 * Si nous devions créer une partie de Tic-Tac-Toe, nous voudrions savoir si la grille est vide, n'est-ce pas ? Notre objectif est de créer une fonction qui le vérifiera pour nous !

Supposons que le plateau se présente sous la forme d'un tableau 3x3, où la valeur est 0 0si une case est vide, 1 1si c'est un « X » ou 1 2si c'est un « O », comme ceci :

[[0, 0, 1],
 [0, 1, 2],
 [2, 1, 0]]
Nous souhaitons que notre fonction renvoie :

-1si le plateau n'est pas encore terminé ET que personne n'a encore gagné (il y a des emplacements vides),
1si « X » gagnait,
2si « O » gagnait,
0si c'est un jeu de chat (c'est-à-dire un match nul).
Vous pouvez supposer que le plateau remis est valide dans le contexte d'une partie de Tic-Tac-Toe.
 */

const board = [
  [0, 0, 1],
  [0, 1, 2],
  [2, 1, 0],
];

/**
 *
 *
 */

function isSolved(board) {
  let result;
  board.forEach((x) => {
    if (x.includes(0)) {
      return -1;
    }
  });
  board.forEach((x) => {
    let X = 0;
    let O = 0;
    x.forEach((y) => {
      if (y == 1) {
        X += 1;
      } else if (y == 2) {
        O += 1;
      }
    });
    if (X == 3) {
      return 1;
    } else if (O == 3) {
      return 2;
    } else {
    }
  });
}
console.log(isSolved(board));

/**
 * Cryptez ceci !

Vous souhaitez créer des messages secrets déchiffrables grâce au kata « Déchiffrez ceci ! » . Voici les conditions :

Votre message est une chaîne de caractères contenant des mots séparés par des espaces.
Vous devez chiffrer chaque mot du message en utilisant les règles suivantes :
La première lettre doit être convertie en son code ASCII.
La deuxième lettre doit être intervertie avec la dernière lettre.
Pour faire simple : il n’y a pas de caractères spéciaux dans les données d’entrée.
Exemples :
encryptThis("Hello") === "72olle"
encryptThis("good") === "103doo"
encryptThis("hello world") === "104olle 119drlo"
 */

let encryptThis = function (text) {
  let words = text.split(" ");
  let result = [];
  words.forEach((x) => {
    let word = "";
    word += x[0].charCodeAt();
    if (x.length > 1) {
      word += x[x.length - 1];
      word += x.slice(2, x.length - 1);
      if (x.length > 2) {
        word += x[1];
      }
    }
    result.push(word);
  });
  return result.join(" ");
};
console.log(encryptThis("A wise old owl lived in an oak"));

console.log("65 119esi 111dl 111lw 108dvei 105n 97n 111ka");
let P;
console.log(P);

// *******************************************

// function getNumberLength(number) {
//   const length = String(number).split("").length;
//   if (number.isNaN() || length <= 21) {
//     return "wrong input";
//   } else {
//     return length;
//   }
// }
// console.log(getNumberLength(7005623021525000000000000000n));

// ******************************
function twoSum(nums, target) {
  let out = [];
  nums.forEach((x, i) => {
    // nums = nums.splice(i);
    nums.forEach((y, j) => {
      if (x + y == target && i != j) {
        out = [j, i];
        return;
      }
    });
  });
  return out;
}
// let arr = [2, 7, 11, 15];
// let spliceed = arr.splice(2);
// console.log(spliceed);

console.log(twoSum([2, 7, 11, 15], 9));
console.log(twoSum([3, 2, 4], 6));
console.log(twoSum([3, 3, 2], 6));

// **************************************************************
/**
 * Les nombres premiers composés uniquement de chiffres impairs sont des nombres premiers à chiffres impairs purs ; cette définition, bien qu'évidente, est nécessaire. Exemples de nombres premiers à chiffres impairs purs : 11, 13, 17, 19, 31… Un nombre premier ne possédant qu'un seul chiffre pair n'est pas un nombre premier à chiffres impairs purs, quel que soit le nombre de chiffres impairs qu'il comporte.

Créez une fonction, only_oddDigPrimes(), qui reçoit un entier positif n >= 3et renvoie une liste contenant trois valeurs :

[nombre de nombres premiers à chiffres impairs purs inférieurs ou égaux à n, plus grand nombre premier à chiffres impairs purs inférieur ou égal à n, plus petit nombre premier à chiffres impairs purs supérieur à n]

Examinons quelques cas :

only_oddDigPrimes(20) ----> [7, 19, 31]
///7, beacause we have seven pure odd digit primes below 20 and are 3, 5, 7, 11, 13, 17, 19
19, because is the nearest prime of this type to 20
31, is the first pure odd digit that we encounter after 20///

only_oddDigPrimes(40) ----> [9, 37, 53]
only_oddDigPrimes(13) ----> [5, 13, 17]
 */

function nbrPrime(p) {
  let isPrime = true;
  for (let j = 2; j <= Math.sqrt(p); j++) {
    if (p % j == 0) {
      isPrime = false;
    }
  }
  return isPrime;
}

function onlyOddDigPrimes(N) {
  let out = [];
  if (!N.length) {
    N = [N];
  }

  N.forEach((n) => {
    let result = [];
    let afterNumber = [];
    let nbr = [];
    for (let i = 2; i <= n; i++) {
      if (nbrPrime(i) && i % 2 != 0) {
        if (i > 10) {
          let counter = 0;
          let highNumber = String(i).split("");
          highNumber.forEach((num) => {
            if (nbrPrime(num) && num % 2 != 0 && counter == 0) {
              if (!nbr.includes(Number(highNumber.join("")))) {
                nbr.push(Number(highNumber.join("")));
              }
            } else {
              counter++;
            }
          });
        } else {
          nbr.push(i);
        }
      }
    }

    for (let j = n + 1; j < n * n; j++) {
      if (nbrPrime(j) && j % 2 != 0) {
        if (j > 10) {
          let counter = 0;
          let highNumber = String(j).split("");
          highNumber.forEach((num) => {
            if (nbrPrime(num) && num % 2 != 0 && counter == 0) {
              if (!afterNumber.includes(Number(highNumber.join("")))) {
                afterNumber.push(Number(highNumber.join("")));
              }
            } else {
              counter++;
            }
          });
        } else {
          afterNumber.push(j);
        }
      }
    }

    result.push(nbr.length, Math.max(...nbr), afterNumber[0]);
    out.push(result);
  });

  if (out.length < 2) {
    out = out[0];
  }

  return out;
}
console.log(onlyOddDigPrimes([20, 40, 55, 60, 100]));

/**
 * Étant donné deux tableaux de chaînes de caractères a1et , a2renvoyez un tableau trié rpar ordre lexicographique des chaînes de caractères de a1qui sont des sous-chaînes de chaînes de caractères de a2.
 * Exemple 1 :
a1 = ["arp", "live", "strong"]

a2 = ["lively", "alive", "harp", "sharp", "armstrong"]

retours["arp", "live", "strong"]

Exemple 2 :
a1 = ["tarp", "mice", "bull"]

a2 = ["lively", "alive", "harp", "sharp", "armstrong"]

retours[]

Remarques :
Les tableaux sont écrits en notation générale. Consultez la section « Vos cas de test » pour des exemples dans votre langage.
En shell bash, `is` a1et a2`is` sont des chaînes de caractères. La valeur renvoyée est une chaîne où les mots sont séparés par des virgules.
Attention : dans certaines langues, ril ne doit y avoir aucun doublon.
 */

function inArray(array1, array2) {
  let result = [];
  array1.forEach((a1) => {
    array2.forEach((a2) => {
      if (a2.includes(a1) && !result.includes(a1)) {
        result.push(a1);
      }
    });
  });

  return result;
}
console.log(
  inArray(
    ["arp", "live", "strong"],
    ["lively", "alive", "harp", "sharp", "armstrong"],
  ),
);

/**
 * Vous venez de découvrir un NxNchamp carré ( ) et vous remarquez un panneau d'avertissement. Ce panneau indique la présence d'une bombe dans le champ quadrillé en 2D qui se trouve devant vous.

Écrivez une fonction qui prend en paramètre un tableau 2D et renvoie la position de la mine. La mine est représentée par l'entier 1correspondant dans le tableau. Les zones du tableau qui ne correspondent pas à la mine sont représentées par 0des espaces.

La position renvoyée doit être un tableau ( Tuple<int, int>en C#, RAX:RDXen NASM, std::pair<std::size_t, std::size_t>en C++) dont le premier élément est l'indice de ligne et le second l'indice de colonne de l'emplacement de la bombe (les deux indices commencent à 0). Tous les tableaux 2D passés à votre fonction seront des carrés NxNet ne contiendront qu'une seule mine.

Exemples (Entrée --> Sortie)
[ [1, 0, 0], [0, 0, 0], [0, 0, 0] ] --> [0, 0]

[ [0, 0, 0], [0, 1, 0], [0, 0, 0] ] --> [1, 1]

[ [0, 0, 0], [0, 0, 0], [0, 1, 0] ] --> [2, 1]

 */

function mineLocation(field) {
  let result = [];
  field.forEach((f, index) => {
    f.forEach((x, i) => {
      if (x == 1) {
        result.push([index, i]);
      }
    });
  });
  return result;
}
console.log(
  mineLocation([
    [0, 0, 0],
    [0, 0, 0],
    [0, 1, 0],
  ]),
);

/************** REVISION****************/

class A {
  constructor(p) {
    this.pass = p;
  }
  static x = 5;
  #password = "1234";
}
let a = new A(90);
a.pass = 56;
console.log(a.pass);

class B extends A {}
console.log(B.password);

console.log("5" - 2);

class User {
  #password = "1234";
  static x = 5;
}
const u = new User();
console.log(u.password);
User.x = 6;
console.log(User.x);
console.log([] == false);

class A1 {
  say() {
    return "A";
  }
}
class B1 extends A1 {
  say() {
    return super.say() + "B";
  }
}
console.log(new B1().say());

let variable = "kdh";

console.log(!!"false");

class Test {}
console.log(typeof Test);

let x = 5;
console.log(++x + x++);

class A2 {
  constructor() {
    return { x: 5 };
  }
}
let a2 = new A2();
console.log(a2.x);

console.log(NaN === NaN);

class User2 {
  constructor(name) {
    this.name = name;
  }
}

class Q14 {
  static test() {
    return this;
  }
}
console.log(Q14.test() === Q14);

console.log([1, 2] + [3, 4]);

function test() {
  return;
  {
    ok: true;
  }
}
console.log(test());

class Q16 {
  method() {}
}
console.log("method" in Q16.prototype);

// class Q18 {
//   static role = "admin";
// }
// const u18 = new Q18();
// console.log(u18.role);

console.log(0 || "JS");

// let g = {};
// let h = {};
// console.log(g == h);
const obj = {
  a3: 1,
  b3: function () {
    return this.a3;
  },
};

const f = obj.b3();
console.log(f);
// class A20 {
//   constructor(){
//     this.x = 1;
//   }
// }
// class B20 extends A20 {
//   constructor(){
//     this.y = 2;
//   }
// }
// new B20();

for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}

console.log(false === "0");

console.log(typeof typeof null);

const arr = [1, 2, 3];
arr.length = 1;
console.log(arr);

console.log(
  (function () {
    return arguments.length;
  })(1, 2, 3),
);

console.log(Boolean(" "));

class UserT {
  name = "Tom";
}
const uT = new User();
uT.name = "Ali";
console.log(uT.name);

/**
 * Q1 = A
 *
 * Q2 = A
 *
 * Q3 =  B
 *
 * Q4 = B
 *
 * Q5 = A
 *
 * Q6 = C
 *
 * Q7 = B
 *
 * Q8 = C
 *
 * Q9 = B
 *
 * Q10 = C
 *
 * Q11 = B
 *
 * Q12 = C
 *
 * Q13 = C
 *
 * Q14 = A
 *
 * Q15 = B
 *
 * Q16 = A
 *
 * Q17 = A
 *
 * Q18 = B
 *
 * Q19 = B
 *
 * Q20 = B
 *
 * Q21 = A
 *
 * Q3 =
 * Q3 =
 * Q3 =
 * Q3 =
 * Q3 =
 * Q3 =
 * Q3 =
 * Q3 =
 * Q3 =
 */

/* CODE WAR*/

/**
 * Les nombres premiers à lecture inversée sont des nombres premiers qui, lus à l'envers en base 10 (de droite à gauche), donnent un nombre premier différent. (Ceci exclut les nombres premiers palindromes.)

Exemples :

13 17 31 37 71 73
13C'est ainsi parce que c'est premier et que, lu de droite à gauche, l'écriture 31est également première. Idem pour les autres.

Tâche
Trouver tous les nombres premiers à l'envers compris entre deux nombres positifs donnés (inclus), le second étant toujours supérieur ou égal au premier. Le tableau ou la chaîne de caractères résultant(e) sera ordonné(e) selon l'ordre naturel des nombres premiers.

Exemples (sous forme générale) :
(start = 2, end = 100) => [13, 17, 31, 37, 71, 73, 79, 97] 
(start = 9900, end = 10000) => [9923, 9931, 9941, 9967]
(start = 501, end = 599) => []
 */

// let status = false;

function backwardsPrime(start, stop) {
  function prime(n) {
    let p = 0;
    let limite = Math.sqrt(n);
    for (let y = 2; y <= limite; y++) {
      if (n % y == 0) {
        p++;
      }
    }
    return p;
  }
  let result = [];
  for (let i = start; i <= stop; i++) {
    if (prime(i) == 0) {
      let inverse = i.toString().split("").reverse();

      let inverseNumber = Number(inverse.join(""));

      if (prime(inverseNumber) == 0 && inverseNumber != i) {
        result.push(i);
      }
    }
  }
  return result;
}
// console.log(backwardsPrime(89943, 91252));

/**
 * On vous donne un tableau (d'une longueur minimale de 3, mais pouvant être très grande) contenant des entiers. Ce tableau est soit entièrement composé d'entiers impairs, soit entièrement composé d'entiers pairs à l'exception d'un seul entier N. Écrivez une méthode qui prend le tableau comme argument et renvoie cet entier « atypique » N.

Exemples
[2, 4, 0, 100, 4, 11, 2602, 36] -->  11 (the only odd number)

[160, 3, 1719, 19, 11, 13, -21] --> 160 (the only even number)
 */

function findOutlier(integers) {
  let number;
  let counterOdd = 0;
  let counterEven = 0;
  integers.forEach((nbr) => {
    if (Math.abs(nbr) % 2 != 0) {
      counterOdd++;
    } else {
      counterEven++;
    }
  });
  if (counterOdd == 1) {
    number = integers.find((x) => Math.abs(x) % 2 != 0);
  } else if (counterEven == 1) {
    number = integers.find((x) => Math.abs(x) % 2 == 0);
  }
  return number;
}

console.log(findOutlier([160, 3, 1719, 19, 11, 13, -21]));

/**
 * Étant donné une phrase anglaise standard passée sous forme de chaîne de caractères, écrivez une méthode qui renvoie une phrase composée des mêmes mots, mais triée par ordre alphabétique de leur première lettre. Cependant, la méthode de tri comporte une particularité :

Tous les mots commençant par une minuscule doivent figurer au début de la phrase triée et être classés par ordre croissant.
Tous les mots commençant par une majuscule doivent suivre, et doivent être triés par ordre décroissant.
Si un mot apparaît plusieurs fois dans la phrase, il doit être renvoyé plusieurs fois dans la phrase triée. Toute ponctuation doit être ignorée.

Exemple
Par exemple, étant donné la chaîne d'entrée "Land of the Old Thirteen! Massachusetts land! land of Vermont and Connecticut!", votre méthode doit renvoyer "and land land of of the Vermont Thirteen Old Massachusetts Land Connecticut". Les lettres minuscules sont triées a -> l -> l -> o -> o -> tet les lettres majuscules sont triées V -> T -> O -> M -> L -> C.

 */

function sort(sentence) {
  let resultSentence = [];
  let lowerCase = [];
  let upperCase = [];
  let upperCaseSort = [];
  let words = sentence.split(" ");
  words.forEach((x) => {
    let str = [...x];
    x = str.map((y) => {
      if (y != "!" && y != "," && y != "." && y != ";" && "'") {
        return y;
      }
    });
    if (x[0].toUpperCase() !== x[0]) {
      lowerCase.push(x.join(""));
    } else {
      upperCase.push(x.join(""));
    }
  });
  lowerCase = lowerCase.sort();
  upperCase = upperCase.sort();
  upperCase.forEach((x) => {
    upperCaseSort.unshift(x);
  });
  resultSentence = lowerCase.concat(upperCaseSort);
  return resultSentence.join(" ");
}
console.log(
  sort(
    "Land of the Old Thirteen! Massachusetts land! land of Vermont and Connecticut!",
  ),
);

console.log(typeof typeof NaN);

function generateHashtag(str) {
  if (str == "") {
    return false;
  } else {
    let stringTab = str.split(" ").filter((x) => x != "");
    let result = "#";
    stringTab.forEach((x) => {
      x = x.replace(x[0], x[0].toUpperCase());
      result += x;
    });
    if (result.length >= 140 || result == "#") {
      return false;
    } else {
      console.log(result.length);
      return result;
    }
  }
}
console.log(generateHashtag("a".repeat(139)), "#A" + "a".repeat(138));

/**
 * Vous recevrez un tableau 2D du labyrinthe et un tableau de directions. Votre tâche consiste à suivre les directions indiquées. Si vous atteignez la sortie avant d'avoir épuisé tous vos déplacements, vous devez renvoyer « Finish » . Si vous heurtez un mur ou sortez des limites du labyrinthe, vous devez renvoyer « Dead » . Si vous vous retrouvez toujours dans le labyrinthe après avoir utilisé tous vos déplacements, vous devez renvoyer « Lost » .
Le réseau de labyrinthes ressemblera à ceci :

maze = [[1,1,1,1,1,1,1],
        [1,0,0,0,0,0,3],
        [1,0,1,0,1,0,1],
        [0,0,1,0,0,0,1],
        [1,0,1,0,1,0,1],
        [1,0,0,0,0,0,1],
        [1,2,1,0,1,0,1]]



maze = [[1,1,1,1,1,1,1],[1,0,0,0,0,0,3],[1,0,1,0,1,0,1],[0,0,1,0,0,0,1],[1,0,1,0,1,0,1],[1,0,0,0,0,0,1],[1,2,1,0,1,0,1]]

…avec la clé suivante

      0 = Endroit sûr pour marcher
      1 = Mur
      2 = Point de départ
      3 = Point d'arrivée
  direction = ["N","N","N","N","N","E","E","E","E","E"] == "Finish"
Règles
1. Le tableau du labyrinthe sera toujours carré, c'est-à-dire N x N , mais sa taille et son contenu varieront d'un test à l'autre.

2. Les positions de départ et d'arrivée changeront pour les épreuves finales.

3. Le tableau des directions sera toujours en majuscules et sera au format N = Nord, E = Est, O = Ouest et S = Sud .

4. Si vous atteignez le point final avant que tous vos mouvements ne soient effectués, vous devez retourner à la case Fin .

5. Si vous heurtez des murs ou sortez des limites du labyrinthe, vous devez retourner Mort .

6. Si vous vous retrouvez toujours dans le labyrinthe après avoir utilisé tous les mouvements, vous devriez retourner à Lost .

 */

/**
 * trouver le debut
 * bouger: comparer les tableaux de direction aux tableaux de maze
 *
 */

function mazeRunner(maze, directions) {
  let start = [];
  maze.forEach((x, ind) => {
    x.forEach((y, i) => {
      if (y == 2) {
        start.push(ind, i);
      }
    });
  });

  let x = start[0];
  let y = start[1];
  for (direc of directions) {
    if (direc == "N") {
      x = x - 1;
      if (x < 0) {
        return "Dead";
      } else {
        if (maze[x][y] == 1) {
          return "Dead";
        }
        if (maze[x][y] == 3) {
          return "Finish";
        }
      }
    }
    if (direc == "E") {
      y = y + 1;
      if (y > maze[0].length - 1) {
        return "Dead";
      } else {
        if (maze[x][y] == 1) {
          return "Dead";
        }
        if (maze[x][y] == 3) {
          return "Finish";
        }
      }
    }
    if (direc == "W") {
      y = y - 1;
      if (y < 0) {
        return "Dead";
      } else {
        if (maze[x][y] == 1) {
          return "Dead";
        }
        if (maze[x][y] == 3) {
          return "Finish";
        }
      }
    }
    if (direc == "S") {
      x = x + 1;
      if (x > maze.length - 1) {
        return "Dead";
      } else {
        if (maze[x][y] == 1) {
          return "Dead";
        }
        if (maze[x][y] == 3) {
          return "Finish";
        }
      }
    }
  }
  return "Lost";
}

console.log(
  mazeRunner(
    [
      [1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 0, 0, 0, 3],
      [1, 0, 1, 0, 1, 0, 1],
      [0, 0, 1, 0, 0, 0, 1],
      [1, 0, 1, 0, 1, 0, 1],
      [1, 0, 0, 0, 0, 0, 1],
      [1, 2, 1, 0, 1, 0, 1],
    ],
    ["N", "E", "E", "E", "E"],
  ),
);

function perfectSquare(string) {
  // let all = string.split("").filter((x) => x != "\n").length;
  let toLigne = string.split("").filter((x) => x == "\n").length;
  let sq = Math.sqrt(string.split("").filter((x) => x == ".").length);

  if (toLigne == 0) {
    return false;
  } else {
    if (sq != 0 && string.includes("/n")) {
      if (sq % 1 == 0) {
        return true;
      } else {
        return false;
      }
    } else {
      return false;
    }
  }

  // return sq != 0 ? sq % 1 == 0 ? true : false : false;
}

// console.log(perfectSquare("...\n... \n..."));
console.log(perfectSquare("...."));
console.log(perfectSquare("..\n.."));
console.log(perfectSquare("...\n...\n..."));

// console.log(perfectSquare("...\r\n...\r\n..."));
// console.log(perfectSquare("\n"));
// console.log(perfectSquare(""));

/**
 * Description
Dans ce jeu de combat tactique, votre héros peut améliorer ses capacités entre les manches. À chaque manche, trois options d'amélioration vous sont proposées , chacune représentée par un nom de compétence et un bonus en pourcentage . Vous devez choisir judicieusement, en suivant une hiérarchie de décisions claire.

Certaines compétences sont privilégiées et doivent toujours être choisies si elles sont disponibles. D'autres sont à proscrire . Les autres sont neutres : elles constituent un choix acceptable en l'absence d'option privilégiée. Si aucune de ces trois options n'est acceptable, il reste toujours la quatrième option implicite : accepter de l'argent .

Tâche
Écrivez une fonction qui choisit l'option à prendre ( A, B, C, ou D) en utilisant les règles suivantes :

Ne choisissez jamais une option si sa compétence figure sur la liste noire .
Si au moins une des compétences proposées appartient à l' ensemble préféré , choisissez celle qui a le pourcentage le plus élevé .
Si aucune compétence proposée n'est préférée mais qu'au moins une est neutre (ni sur liste noire ni préférée), choisissez la compétence neutre avec le pourcentage le plus élevé .
Si les trois compétences sont sur liste noire, choisissez D(pour de l'argent).
Si plusieurs options présentent le même pourcentage le plus élevé à l'étape où vous vous trouvez, vous pouvez en retourner n'importe laquelle.
Remarque : les compétences peuvent apparaître plusieurs fois et les paires peuvent contenir des doublons.

Saisir:

preferred: ensemble de compétences (compétences que vous préférez fortement).
blacklisted: ensemble de chaînes de caractères (compétences que vous ne devriez jamais acquérir).
options: tuple de 3 paires exactement (skill, percentage), représentant les options A , B et C dans l'ordre.
skill: une chaîne de caractères contenant le nom de la compétence
percentage: un entier positif compris entre 10 et 100
Sortir:

Un seul caractère :
"A", "B", ou "C"→ option choisie.
"D"→ si vous prenez de l'argent.
Exemples :

préféré	liste noire	options	résultat attendu
attaque, défense	chance	(chance, 25) → A
(vitesse, 20) → B
(défense, 15) → C	Il faudrait choisir C : défense (la seule option préférable disponible).
attaque	chance, vitesse, défense	(chance, 30) → A
(vitesse, 20) → B
(défense, 15) → C	Devrait renvoyer D : toutes les options (A, B, C) sont sur liste noire, donc on utilise D par défaut.
attaque	chance	(chance, 30) → A
(vitesse, 20) → B
(défense, 15) → C	Il convient de choisir B : vitesse (neutre) avec la valeur la plus élevée parmi les compétences neutres.
attaque, défense	chance	(attaque, 20) → A
(défense, 20) → B
(vitesse, 10) → C	Il convient de choisir A ou B : l’attaque et la défense sont toutes deux préférables et ont une valeur égale, donc A ou B est acceptable.

 */

let preferred = new Set(["attaque", "défense"]);
let blacklisted = new Set(["chance"]);
let options = [
  ["vitesse", 20],
  ["défense", 10],
  ["défense", 20],
];

function pick(preferred, blacklisted, options) {
  // Tableau contenant les options préférés se trouvant dans la liste d'option
  let preferredAvailable = [];
  // Tableau contenant les options neutre
  let unavailable = [];

  for (let opt of options) {
    if (preferred.has(opt[0])) {
      preferredAvailable.push(opt);
    }
    if (!preferred.has(opt[0]) && !blacklisted.has(opt[0])) {
      unavailable.push(opt);
    }
  }

  // Quand le tableau des options neutres et le tableau des options préférés  sont nuls
  if (preferredAvailable.length == 0 && unavailable.length == 0) {
    return "D";
  }

  if (preferredAvailable.length == 0 && !unavailable.length == 0) {
    let pourcentage = unavailable.reduce((acc, curr) =>
      acc[1] < curr[1] ? curr : acc,
    );
    for (let x in options) {
      if (options[x][0] == pourcentage[0] && options[x][1] == pourcentage[1]) {
        if (x == 0) {
          return "A";
        }
        if (x == 1) {
          return "B";
        }
        if (x == 2) {
          return "C";
        }
      }
    }
  } else {
    let pourcentage = preferredAvailable.reduce((acc, curr) =>
      acc[1] < curr[1] ? curr : acc,
    );
    for (let x in options) {
      if (options[x][0] == pourcentage[0] && options[x][1] == pourcentage[1]) {
        if (x == 0) {
          return "A";
        }
        if (x == 1) {
          return "B";
        }
        if (x == 2) {
          return "C";
        }
      }
    }
  }
}
// console.log(pick(preferred, blacklisted, options));

/**
 * Vous avez découvert le bonheur divin qu'est posséder un chien et un jardin. Maintenant, au travail ! :D

Étant donné un tableau 2D représentant votre jardin, vous devez trouver et ramasser toutes les crottes de chien - représentées par '@'.

bagsLe nombre de sacs à votre disposition ( ) et la capacité d'un sac ( ) vous seront également indiqués cap. S'il n'y a aucun bagssac, vous ne pouvez rien ramasser ; vous pouvez donc ignorer cette information cap.

Vous devez vérifier si vous avez une capacité suffisante pour ramasser tous les déchets et remettre votre jardin propre.

Si vous le faites, retournez 'Clean', sinon retournez 'Cr@p'.

Attention cependant : si votre chien est dehors ( 'D'), il devient très sensible à la surveillance. S’il est là, vous devez rentrer 'Dog!!'.

Par exemple:

bags = 2
cap = 2
x (or garden) =
[[ _ , _ , _ , _ , _ , _ ],
 [ _ , _ , _ , _ , @ , _ ],
 [ @ , _ , _ , _ , _ , _ ]]
 */

function crap(garden, bags, cap) {
  let crottes = 0;
  for (let x of garden) {
    if (x.includes("D")) {
      return "Dog!!";
    } else {
      x.forEach((y) => {
        if (y == "@") {
          crottes++;
        }
      });
    }
  }
  return bags * cap >= crottes
    ? "Clean"
    : bags * cap < crottes
      ? "Cr@p"
      : "Clean";
}

function getNumberLength(n) {
  let number = String(n);
  return !number.includes("e+") || n == NaN
    ? "wrong input"
    : parseInt(number.split("e+")[1]) + 1;
}

/**
 * Complétez la solution afin que la fonction interprète correctement la syntaxe camelCase, en utilisant un espace entre les mots.

Exemple
"camelCasing"  =>  "camel Casing"
"identifier"   =>  "identifier"
""             =>  ""
 */
function solutionCamal(string) {
  let result = [];
  let words = [...string];
  let startIndex = 0;
  for (let w = 0; w < words.length; w++) {
    if (words[w].toUpperCase() == words[w]) {
      let word = words.slice(startIndex, w).join("");
      result.push(word);
      result.push(" ");
      startIndex = w;
    }
  }
  result.push(words.slice(startIndex, words.length).join(""));
  return result.join("");
}
console.log(solutionCamal("camelCasing"));

/**
 * Terminez la solution de sorte qu'elle prenne en entrée n(un entier) et renvoie une chaîne de caractères qui est la représentation décimale du nombre, les chiffres étant regroupés par des virgules après chaque groupe de 3 chiffres.

Supposer:0 <= n <= 2147483647

Exemples
       1  ->           "1"
      10  ->          "10"
     100  ->         "100"
    1000  ->       "1,000"
   10000  ->      "10,000"
  100000  ->     "100,000"
 1000000  ->   "1,000,000"
35235235  ->  "35,235,235"
 */
function groupByCommas(n) {
  let result = [];
  let number = String(n);
  if (number.length > 3) {
    number = number.split("").reverse();
    for (let num = 0; num < number.length; num++) {
      if (num % 3 == 0 && num != 0) {
        result.push(",");
      }
      result.push(number[num]);
    }
    return result.reverse().join("");
  } else {
    return number;
  }
}
console.log(groupByCommas(10000));

/**
 * Voici des enfants, chacun ayant un certain nombre de pommes. Il faut maintenant trouver une solution pour que chaque enfant ait le même nombre de pommes.

Nous devons procéder à la redistribution étape par étape. À chaque étape, nous pouvons transférer des ressources two applesd'un enfant à un autre (qu'ils soient voisins ou non, cela n'a pas d'importance).

Étant donné un tableau applesreprésentant le nombre de pommes par enfant, votre tâche consiste à calculer le nombre minimal d'étapes de la transition. Si cela est impossible, renvoyez `false` -1.

Exemple
Pour apples=[7,15,9,5], la sortie devrait être 3.

                       7 15 9 5
step 1: 15-2, 5+2 ---> 7 13 9 7
step 2: 13-2, 7+2 ---> 9 11 9 7
step 3: 11-2, 7+2 ---> 9  9 9 9
Pour apples=[7,7,7,7], la sortie devrait être 0.

Les pommes des enfants sont déjà égales. Inutile d'en faire plus.

Pour apples=[7,7,7,5], la sortie devrait être -1.

26 pommes ne peuvent pas être partagées équitablement entre 4 enfants.
 */
function minSteps(apples) {
  let counter = 0;
  let newApples = [...apples];
  let sum = newApples.reduce((accu, curr) => accu + curr, 0) / apples.length;
  if (Math.min(...newApples) == Math.max(...newApples)) return 0;
  if (sum != Math.floor(sum)) return -1;

  while (Math.min(...newApples) != Math.max(...newApples)) {
    let max = Math.max(...newApples);
    let min = Math.min(...newApples);
    let stepRemove = max - 2;
    let stepAdd = min + 2;
    for (let i in newApples) {
      if (newApples[i] == max) newApples.splice(i, 1, stepRemove);
      if (newApples[i] == min) newApples.splice(i, 1, stepAdd);
    }

    counter++;
  }
  return counter;
}
// console.log(minSteps([7,15,9,5]));

/**
 * Les carrés magiques sont des n x ngrilles de nombres où la somme des nombres des côtés et des diagonales est toujours égale à la somme des nombres.

Exemple
Ci-dessous figure le célèbre Lo Shucarré magique. Dans ce cas, la somme des lignes, des colonnes et des diagonales d'un tableau est toujours égale à .15

var arr = [
  [8, 1, 6]
  [3, 5, 7]
  [4, 9, 2]
];
Détails
Votre objectif est de créer une magicSquare()fonction qui renvoie une valeur booléenne indiquant si le n x ntableau est un carré magique ou non ; c'est-à-dire qui renvoie vrai trueou faux.false

Tableaux 3 x 3
magicSquare([[8, 1, 6], [3, 5, 7], [4, 9, 2]]) // should return true
magicSquare([[9, 14, 7],[8, 10, 12],[13, 6, 11]]) // should return true
magicSquare([[8, 6, 1], [3, 5, 7], [4, 9, 2]]) // should return false
Matrices 4 x 4
magicSquare([[1, 15, 14, 4], [10, 11, 8, 5],[7, 6, 9, 12],[16, 2, 3, 13]]) // should return true
magicSquare([[16, 3, 2, 13], [5, 10, 11, 8],[9, 6, 7, 12],[4, 15, 14, 1]]) // should return true
magicSquare([[9, 6, 3, 16], [4, 15, 10, 5],[14, 1, 8, 11],[7, 18, 13, 2]]) // should return false
Les tableaux contenant des éléments de longueur nulle doivent renvoyer faux, car il ne s'agit pas d'un véritable carré magique.
Les tableaux peuvent également contenir des valeurs `int` nullet undefined`double`, configurez donc votre code pour gérer ces entrées supplémentaires.
Seuls les carrés magiques 3x3 et 4x4 seront testés ici.
 */

// function magicSquare(arr) {
//   let ligne = 0;
//   let colonne = 0;
//   let col = 0;
//   let diago = 0;
//   let length = 0;
//   let oldCol = 0;
//   for (let ar of arr) {
//     length = ar.length;
//     ligne += ar.reduce((acc, cur) => acc + cur, 0);
//   }
//   for (let ar of arr) {
//     let n = 0;
//     col += ar[n];
//     colonne += ar[n];
//   }
//   oldCol = col;
//   col = 0;
//   for (let ar of arr) {
//     let n = ar.length - 1;
//     col += ar[n];
//     colonne += ar[n];
//   }
//   if (col != oldCol) {
//     return false;
//   } else {
//     col = 0;
//   }
//   for (let ar of arr) {
//     let n = ar.length - 2;
//     col += ar[n]
//     colonne += ar[n];
//   }
//   oldCol = col;
//   if (col != oldCol) {
//     return false;
//   } else {
//     col = 0;
//   }
//   if (arr[0].length == 4) {
//     for (let ar of arr) {
//       let n = ar.length - 3;
//       colonne += ar[n];
//     }
//   }
//   for (let x = 0; x < arr.length; x++) {
//     diago += arr[x][x];
//   }
//   for (let x = arr.length - 1; x >= 0; x--) {
//     diago += arr[x][x];
//   }
//   if (colonne % length == 0 && ligne % length == 0 && diago % 2 == 0) {
//     return true;
//   } else {
//     return false;
//   }
// }

function magicSquare(arr) {
  const length = arr.length;
  let currentCol = 0;
  if (length != 3 && length != 4) {
    return false;
  }
  for (let num of arr) {
    for (let value of num) {
      if (typeof value !== "number" || (num.length != 3 && num.length != 4))
        return false;
    }
  }
  const firstLine = arr[0].reduce((acc, cur) => acc + cur, 0);
  for (let ar in arr) {
    const currentLigne = arr[ar].reduce((acc, cur) => acc + cur, 0);
    if (currentLigne != firstLine) return false;
    for (let a in arr) {
      currentCol += arr[a][ar];
    }
    if (currentCol != firstLine) return false;
    currentCol = 0;
  }

  let diago = 0;
  for (let x = 0; x < arr.length; x++) {
    diago += arr[x][x];
  }

  if (diago != firstLine) {
    return false;
  } else {
    diago = 0;
    for (let x = arr.length - 1; x >= 0; x--) {
      diago += arr[x][x];
    }
    if (diago != firstLine) return false;
  }
  return true;
}

// false

/**
 * Énoncé du problème
On place plusieurs rectangles de largeurs et de hauteurs différentes dans un rectangle extérieur de surface minimale. Étant donné trois boîtes rectangulaires, trouver la surface minimale qu'elles peuvent occuper. Les boîtes ne doivent pas se chevaucher et doivent être posées au sol.

Saisir
Trois paires de nombres sont fournies en entrée : les longueurs (a1, b1, a2, b2, a3, b3) des côtés des boîtes. (1 ≤ ai, bi ≤ 10⁴)

Sortir
Renvoyer un nombre égal à la surface occupée minimale.

Exemple
Exemple de saisie :

packing_rectangles(4,10,5,11,12,3)
Exemple de sortie :

144
 */
function packingRectangles(a1, b1, a2, b2, a3, b3) {
  return 0;
}

/**
 * Description:
Soit un tableau d'entiers arrtrié et décalé. Que signifie « trié et décalé » ? Autrement dit : initialement, le tableau était trié, comme ceci :

arr = [1,2,3,4,5,6]
Le tableau effectue ensuite une opération de décalage (la valeur du décalage est inconnue), peut-être devenue :

[5,6,1,2,3,4]
Voici ce qu'est un tableau « trié et décalé ».

Étant donné un nombre n, votre tâche consiste à trouver et à renvoyer l'index de n. Ou à renvoyer -1 si nn'est pas trouvé.

Note:
Les arguments arrdoivent toujours être un tableau valide ; tous les éléments sont des entiers (positifs, négatifs et nuls) ; vous pouvez supposer qu’il n’y a pas de nombres en double dans le tableau.
Veuillez veiller à optimiser le code afin d'éviter les dépassements de délai.
Lors du test de performance (10 000 000 éléments x 100 cas de test), le temps d'exécution de chaque cas de test doit être inférieur à 3 ms. Autrement dit, votre algorithme doit être plus rapide que O(n) et votre code doit s'exécuter à la vitesse de l'éclair !
Quelques exemples
findIndexOf([5,6,1,2,3,4],3) === 4
findIndexOf([9,11,12,1,3,5,7],5) === 5
findIndexOf([9,11,12,1,3,5,7],2) === -1
 */

function findIndexOf(arr, n) {
  if (!arr.includes(n)) return -1;
  for (let index in arr) {
    if (arr[index] == n) {
      return Number(index);
    }
    break;
  }
}

/**
 * Créez une méthode nommée « rotate » qui renvoie un tableau donné dont les éléments sont pivotés n.

Si n est supérieur à 0, le tableau doit pivoter vers la droite. Si n est inférieur à 0, il doit pivoter vers la gauche. Si n vaut 0, le tableau doit rester inchangé.

Exemple:

with array [1, 2, 3, 4, 5]

n = 1      =>    [5, 1, 2, 3, 4]
n = 2      =>    [4, 5, 1, 2, 3]
n = 3      =>    [3, 4, 5, 1, 2]
n = 4      =>    [2, 3, 4, 5, 1]
n = 5      =>    [1, 2, 3, 4, 5]
n = 0      =>    [1, 2, 3, 4, 5]
n = -1     =>    [2, 3, 4, 5, 1]
n = -2     =>    [3, 4, 5, 1, 2]
n = -3     =>    [4, 5, 1, 2, 3]
n = -4     =>    [5, 1, 2, 3, 4]
n = -5     =>    [1, 2, 3, 4, 5]
La rotation ne doit pas être limitée par les indices disponibles dans le tableau. Autrement dit, si l'on dépasse le nombre d'indices du tableau, la rotation continue.

Exemple:

with array [1, 2, 3, 4, 5]

n = 7        =>    [4, 5, 1, 2, 3]
n = 11       =>    [5, 1, 2, 3, 4]
n = 12478    =>    [3, 4, 5, 1, 2]
 */
function rotate(data, n) {
  if (n == 0) return data;
  let newData = [...data];
  if (n > 0) {
    while (n != 0) {
      remove = newData.splice(data.length - 1);
      n--;
      newData = remove.concat(newData);
    }
  }

  if (n < 0) {
    while (n != 0) {
      remove = newData.splice(1);
      n++;
      newData = remove.concat(newData);
    }
  }
  console.log(n % data.length);

  return newData;

  // if (n > 0) {
  //   remove = data.splice(data.length - n);
  //   return remove.concat(data);
  // }

  // if (n < 0) {
  //   if (n < -(data.length)) {
  //     n = Math.abs(n) - data.length;
  //     console.log(n);
  //     remove = data.splice(n);
  //     console.log(remove);
  //   }

  //   remove = data.splice(-n);
  //   // console.log(remove)
  //   // console.log(data);
  //   return remove.concat(data);
  // }
}
console.log(rotate([1, 2, 3, 4, 5], -7));
//[2, 3, 4, 5, 1]
// console.log(rotate([1, 2, 3, 4, 5], 3));

/**
 * Étant donné un nombre quelconque de tableaux triés par ordre croissant , trouvez le n-ième plus petit nombre de tous leurs éléments.

Tous les arguments, sauf le dernier, seront des tableaux, le dernier argument est n.

nthSmallest([1,5], [2], [4,8,9], 4) // returns 5 because it's the 4th smallest value
 */
function nthSmallest(arr) {
  const n = arr[1];
  const array = arr[0].reduce((accu, curr) => accu.concat(curr));
  let minNumber = 0;
  let counter = 0;
  let tab = [];
  let newArray = [...array];
  for (let index in newArray) {
    let min = Math.min(newArray);
    if (newArray[index] == min) {
      newArray.splice(index, index + 1);
      tab.push(newArray.splice(index, index + 1));

      counter++;
    }
    if (counter == n) {
      minNumber = newArray[index];
    }
  }
  return tab;
}
console.log(
  nthSmallest([
    [
      [2, 8, 12],
      [4, 6, 10],
    ],
    5,
  ]),
);

/**
 * La racine numérique est la somme récursive de tous les chiffres d'un nombre.

Étant donné n, calculez la somme des chiffres de n. Si cette valeur comporte plus d'un chiffre, continuez à simplifier de cette manière jusqu'à obtenir un nombre à un seul chiffre. L'entrée sera un entier non négatif.

Exemples
    16  -->  1 + 6 = 7
   942  -->  9 + 4 + 2 = 15  -->  1 + 5 = 6
132189  -->  1 + 3 + 2 + 1 + 8 + 9 = 24  -->  2 + 4 = 6
493193  -->  4 + 9 + 3 + 1 + 9 + 3 = 29  -->  2 + 9 = 11  -->  1 + 1 = 2
 */
// function digitalRoot(n) {
//   let result = 0;
//   function sum(N) {
//     result = 0;
//     let numbers = String(N).split("");
//     for (let num of numbers) {
//       result = numbers.reduce((accu, curr)=>{accu + curr});
//     }
//   }
//   sum(n);
//   if (String(result).length > 1) {
//     while (String(result).length > 1) {
//       sum(result);
//     }
//   }
//   return result;
// }
// console.log(digitalRoot(493193));

/**
 * Vous avez deux arguments : stringune chaîne de lettres aléatoires (uniquement en minuscules) et arrayun tableau de chaînes de caractères (représentant des sentiments). Votre tâche consiste à retourner le nombre de sentiments spécifiques contenus dans le tableau array.

Par exemple:

string -> 'yliausoenvjw'
array -> ['anger', 'awe', 'joy', 'love', 'grief']
output -> '3 feelings.' // 'awe', 'joy', 'love'


string -> 'griefgriefgrief'
array -> ['anger', 'awe', 'joy', 'love', 'grief']
output -> '1 feeling.' // 'grief'


string -> 'abcdkasdfvkadf'
array -> ['desire', 'joy', 'shame', 'longing', 'fear']
output -> '0 feelings.'
Si ce sentiment peut se former une seule fois, alors +1 à la réponse.

Si le sentiment peut être formé plusieurs fois à partir de lettres différentes, +1 à la réponse.

Chaque lettre de string« angerw » participe à la formation de tous les sentiments. « angerw » -> 2 sentiments : « anger » et « awe ».
 */

function countFeelings(string, array) {
  let result = [];
  for (let feel of array) {
    let Feel = feel.split("");
    let count = 0;
    Feel.forEach((x) => {
      if (string.includes(x)) {
        count += 1;
      }
    });
    if (count == Feel.length) {
      result.push(feel);
    }
  }
  let numberFeel = result.length;
  let feel;
  if (numberFeel == 1) {
    feel = "feeling.";
  }
  if (numberFeel == 0 || numberFeel > 1) {
    feel = "feelings.";
  }

  let tab = [numberFeel, feel];
  return tab.join(" ");
}

/**
 * Les pirates ont la fâcheuse habitude d'énoncer difficilement. Ils ont tendance à confondre toutes les lettres et à hurler sur les gens.

Enfin, il nous faut un moyen de déchiffrer ce que disent ces pirates.

Écrivez une fonction qui accepte un ensemble de lettres mélangées ainsi qu'un dictionnaire, et qui renvoie une liste de mots que le pirate aurait pu vouloir dire.

Par exemple:

grabscrab( "ortsp", ["sport", "parrot", "ports", "matey"] )
Devrait retourner ["sport", "ports"].

Renvoie les correspondances dans le même ordre que dans le dictionnaire. Renvoie un tableau vide s'il n'y a aucune correspondance.

Bonne chance!
 */

function grabscrab(anagram, dictionary) {
  let result = [];
  let anan = anagram.split('').sort().join('');
  for (let str of dictionary){
    let string = str.split('').sort().join('');
    if (string == anan){
      result.push(str);
    }
  }
  return result;
}
console.log(grabscrab("ortsp", ["sport", "parrot", "ports", "matey"]));

/**
 * L'objectif de cet exercice est de convertir une chaîne de caractères en une nouvelle chaîne où chaque caractère de la nouvelle chaîne est indiqué comme unique "("s'il apparaît une seule fois dans la chaîne originale, ou ")"comme unique s'il apparaît plusieurs fois. La casse n'est pas prise en compte pour déterminer si un caractère est un doublon.

Exemples
"din"      =>  "((("
"recede"   =>  "()()()"
"Success"  =>  ")())())"
"(( @"     =>  "))((" 
Notes
Dans certaines langues, les messages d'assertion peuvent être ambigus quant à leur contenu. Si vous lisez « » "...It Should encode XXX", il "XXX"s'agit du résultat attendu, et non de l'entrée !
 */

function duplicateEncode(word) {
  let result = "";
  let string = word.toLowerCase().split("");
  let st = [...string];
  let more = [];

  let length = string.length;
  
  while (length > 0){
    let s = st.shift();
    if (st.includes(s)){
      more.push(s)
    }
    length = length-1
  }
  
  for (st of string) {
    let str = st.split('');
    str.forEach((x)=> {
      if (more.includes(x)) {
        result += ')'
      }else {result += '('}
    })
  }
  return result
}
console.log(duplicateEncode("Success"));

