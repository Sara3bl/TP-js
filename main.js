import { PRODUCTS } from "./data/products.js";  


PRODUCTS.forEach((p) => console.log(p.name));// affiche seulment nom des produits


import { isExpired } from "./utils/date.js";  //

const expired = PRODUCTS.filter(p => isExpired(p.expiryDate));// affiche les produits expiré
console.log("Produits expirés :", expired);

const total = PRODUCTS.reduce(
  (somme, p) => somme + p.price * p.quantity, // calcule et affiche le totale du stock
  0
);
console.log("Valeur totale du stock :", total, "MAD");

const promo = PRODUCTS.filter(p => p.tags.includes("promo")); // affiche les produits en promo 
console.log("Produits en promo :", promo.map(p => p.name));

const sorted = [...PRODUCTS].sort((a, b) => a.price - b.price); // trie les produits en ordre croissant 
console.log("Tri par prix croissant :", sorted.map(p => p.name));
