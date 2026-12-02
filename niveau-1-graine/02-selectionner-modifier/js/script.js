// =========================================================
// Fiche plante : la tomate — exercice 02
// Chaque TODO correspond à une étape du README.
// =========================================================

// ===== ÉTAPE 1 : SÉLECTIONNER UN ÉLÉMENT =====
// TODO 1 : sélectionnez le titre de la fiche (#titre-fiche) avec
// document.querySelector, rangez-le dans une constante, affichez-le avec
// console.log, puis changez son texte avec textContent.
const titreFiche = document.querySelector("#titre-fiche");
console.log(titreFiche);
titreFiche.textContent="La tomate cerise";

// ===== ÉTAPE 2 : SÉLECTIONNER PLUSIEURS ÉLÉMENTS =====
// TODO 2 : sélectionnez tous les <li> de la liste des caractéristiques avec
// querySelectorAll, affichez leur nombre, puis parcourez-les avec forEach.
const caracteristiques = document.querySelectorAll(".caracteristiques li");

console.log(`Il y a ${caracteristiques.length} caratéristiques`);

caracteristiques.forEach(function(carateristique, index){
    console.log(index);
    console.log(carateristique)
});

// ===== ÉTAPE 3 : LES CLASSES =====
// TODO 3 : avec classList, mettez le premier <li> en avant, affichez le
// conseil caché (#conseil), puis testez toggle et contains.
const element = caracteristiques[0];
element.classList.add("mise-en-avant");

document.querySelector("#conseil").classList.remove("cache");

element.classList.toggle("mise-en-avant");
element.classList.toggle("mise-en-avant");

console.log(element.classList.contains("mise-en-avant"));


// ===== ÉTAPE 4 : LES ATTRIBUTS ET L(ES DONNÉES =====
// TODO 4 : corrigez l'attribut alt de la photo, changez le lien, puis lisez
// et modifiez les attributs data-* de la pastille avec dataset.
const fresh = document.querySelector("#photo-plante");
console.log(fresh.getAttribute("alt"));

fresh.setAttribute("alt", "une belle tomate rouge");
console.log(fresh.getAttribute("alt"));

const Evelyne = document.querySelector("#lien-source")
Evelyne.setAttribute("href", "https://fr.wikipedia.org/wiki/Tomate");
Evelyne.setAttribute("target", "_blank");
Evelyne.setAttribute("rel", "noopener noreferrer");

const osmose=document.querySelector("#pastille-etat");
console.log(osmose.dataset.etat);
console.log(osmose.dataset.jours);

// ===== ÉTAPE 5 : STYLE EN LIGNE OU CLASSE ? =====
// TODO 5 : essayez element.style.border sur la photo, observez le résultat
// dans F12, puis remplacez-le par la classe .contour.
const photo = document.querySelector("#photo-plante");
photo.classList.add("contour")

// ===== ÉTAPE 6 : NAVIGUER DANS L'ARBRE =====
// TODO 6 : à partir d'un <li>, retrouvez son parent, ses frères et la
// section qui le contient, puis écrivez le nombre de caractéristiques
// dans #nb-caracteristiques.
const parent = element.parentElement;
console.log(parent);
console.log(parent.children.length);
console.log(element.nextElementSibling);
console.log(element.closest("article"));

document.querySelector("#nb-caracteristiques").textContent=`Nombre de caractéristiques : ${parent.children.length}`;

// ===== ÉTAPE 7 : LA PASTILLE D'ÉTAT =====
// TODO 7 : lisez le nombre de jours dans data-jours, convertissez-le en
// nombre et mettez à jour le texte et data-etat de la pastille.
const midi = osmose.dataset.jours;


const conversion = Number(midi);

console.log(conversion);

if(midi <= 0){
    osmose.textContent ="Prête à acceuillir";
    osmose.dataset.etat ="pret";
}else if(midi>= 1 && midi<=7){
    osmose.textContent ="Récolte dans N jours";
    osmose.dataset.etat="bientot"
}else{
    osmose.textContent ="En croissance";
    osmose.dataset.etat="en-croissance";
}



// ===== ÉTAPE 8 : TEXTE OU HTML ? ET SI L'ÉLÉMENT N'EXISTE PAS ? =====
// TODO 8 : comparez textContent et innerHTML, puis testez un sélecteur
// qui ne trouve rien (résultat : null).
