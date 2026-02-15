// Compteur de jours d'entrainement
let joursEntrainement = 1;
function ajouterJour() {
    joursEntrainement ++;
    document.getElementById('compteur').textContent = joursEntrainement;
}

function reinitialiser() {
    joursEntrainement = 0;
    document.getElementById('compteur').textContent = joursEntrainement;
}

// Message de motivation aléatoire
function afficherMotivation() {
    const message = [
        "Continue comme ça ! 💪",
        "Tu es un guerrier ! 🔥",
        "Chaque jour compte ! 🚀",
        "Tu vas y arriver ! ⭐"
    ];
    const random = Math.floor(Math.random() * message.length);
    alert(message[random]);
}