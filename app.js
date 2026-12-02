// QUESTIONS REPONSES

// Tableau des questions et réponses
let questions = [
    {
        question: `Qui est le pokemon de Sacha ?`,
        reponse: `Pikachu`
    },
    {
        question: `Pete et Repete sont sur un bateau. Pete tombe a l'eau. Qui reste-t-il sur le bateau ?`,
        reponse: `Repete`
    },
    {
        question: `Quel est le manga le plus vendu de l'histoire ?`,
        reponse: `One Piece`
    },
    {
        question: `Qui a chanté l'album "Thriller"?`,
        reponse: `Michael Jackson`
    }
];

let score = 0;

// On pose chaque question
for (let i = 0; i < questions.length; i++) {

    let reponseJoueur = prompt(questions[i].question);

    // On compare 
    if (reponseJoueur.toLowerCase === questions[i].reponse) {
        alert("Bonne réponse !");
        score = score + 1;
    } else {
        alert("Mauvaise réponse. La bonne réponse était : " + questions[i].reponse);
    }
}

// Affichage du score final

alert("Partie terminée ! Ton score est de : " + score + " / " + questions.length);

if (score === questions.length) {
    alert("Félicitations ! Tu as tout trouvé !");
}
else if (score >= questions.length / 2) {
    alert("Bien joué ! Tu as un bon score.");
}
else {
    alert("Continue à t'entraîner, tu vas progresser !");
}












// Role : attribuer des valeurs au mouvements
// Parametres : tableau jankenpon 
// Retour : les valeurs




