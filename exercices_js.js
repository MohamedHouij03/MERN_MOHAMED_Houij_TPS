// Seance 1 - Exercice 2 : les notions JavaScript de la seance
// Lancer avec : node exercices_js.js

const produits = [
    { nom: 'Clavier', prix: 45 },
    { nom: 'Écran', prix: 320 },
    { nom: 'Souris', prix: 25 }
];

// 1. Destructuration : nom et prix du premier produit
const { nom, prix } = produits[0];
console.log(nom, prix);

// 2. find : le produit qui s'appelle 'Souris'
const souris = produits.find(p => p.nom === 'Souris');
console.log(souris.prix);

// 3. filter : les produits dont le prix est inferieur a 100
const pasChers = produits.filter(p => p.prix < 100);
console.log(pasChers);

// 4. Fonction flechee avecRemise : prix moins 10 %
const avecRemise = (prix) => prix - prix * 0.1;
console.log(avecRemise(320));

// Bonus : map transforme chaque element
const noms = produits.map(p => p.nom);
console.log(noms);
