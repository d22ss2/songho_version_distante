
let plateau = [5,5,5,5,5,5,5, 5,5,5,5,5,5,5];
let scoreNord = 0;
let scoreSud = 0;
let tour = "SUD"; 
let jeuActif = true;

const casesElements = document.querySelectorAll('.case');
const texteTour = document.getElementById('tour');
const textScoreNord = document.getElementById('score-nord');
const textScoreSud = document.getElementById('score-sud');
const btnRecommencer = document.getElementById('btn-recommencer');
const selectRole = document.getElementById('role');

function mettreAjoutPlateau(){
    casesElements.forEach((casehtml)=>{
        const index = parseInt(casehtml.getAttribute('data-index'));
        casehtml.textContent = plateau[index];
    });
    textScoreNord.textContent = scoreNord;
    textScoreSud.textContent = scoreSud;
    texteTour.textContent = tour;
}

function chargerEtatPartie() {
    fetch('serveur.php')
        .then(response => response.json())
        .then(data => {
            plateau = data.plateau;
            scoreNord = data.scoreNord;
            scoreSud = data.scoreSud;
            tour = data.tour;
            jeuActif = data.jeuActif;
            mettreAjoutPlateau();
        })
        .catch(error => console.error("Erreur AJAX de chargement:", error));
}

function sauvegarderEtatPartie() {
    const etat = {
        plateau: plateau,
        scoreNord: scoreNord,
        scoreSud: scoreSud,
        tour: tour,
        jeuActif: jeuActif
    };

    fetch('serveur.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(etat)
    })
    .then(response => response.json())
    .catch(error => console.error("Erreur AJAX de sauvegarde:", error));
}

casesElements.forEach((casehtml)=>{
    casehtml.addEventListener('click', ()=>{
        const index = parseInt(casehtml.getAttribute('data-index'));
        const campCase = casehtml.getAttribute('data-camp');
        const monRole = selectRole.value;

        if(!jeuActif) return;
        if(plateau[index] === 0) return;
        
        if(monRole !== tour) {
            alert("Ce n'est pas votre tour de jouer !");
            return;
        }
        
        if(campCase !== monRole.toLowerCase()){
            alert("Ce n'est pas ton camp !");
            return;
        }

        if (adversaireAffame()) {
            if (!coupNourritAdversaire(index)) {
                alert("Solidarité obligatoire ! Tu dois jouer un coup qui nourrit l'adversaire.");
                return;
            }
        }

        if ((tour === "SUD" && index === 7) || (tour === "NORD" && index === 6)) {
            let nbrGraines = plateau[index];
            if (nbrGraines === 1 || nbrGraines === 2) {
                alert("Interdit ! Tu ne peux pas semer seulement 1 ou 2 graines chez l'adversaire depuis ta case 7.");
                return;
            }
        }

        jouerCoup(index);
    });
});

btnRecommencer.addEventListener('click', ()=> {
    plateau = [5,5,5,5,5,5,5,  5,5,5,5,5,5,5];
    scoreNord = 0;
    scoreSud = 0;
    tour = "SUD";
    jeuActif = true;
    sauvegarderEtatPartie();
    mettreAjoutPlateau();
});

function jouerCoup(indexClique){
    let graines = plateau[indexClique];
    plateau[indexClique] = 0;
    let indexActuel = indexClique;
    const caseDepart = indexClique;

    while(graines > 0){
        if(indexActuel >= 0 && indexActuel <= 5){
            indexActuel++;
        } else if (indexActuel === 6) {
            indexActuel = 13;
        } else if (indexActuel >= 8 && indexActuel <= 13) {
            indexActuel--;
        } else if (indexActuel === 7) {
            indexActuel = 0;
        }

        if(indexActuel === caseDepart){
            continue; 
        }

        plateau[indexActuel]++;
        graines--;
    }

    verifierRecolte(indexActuel);
    tour = (tour === "SUD") ? "NORD" : "SUD";
    
    sauvegarderEtatPartie();
    mettreAjoutPlateau();
}

function verifierRecolte(dernierIndex){
    const campAdverse = (tour === "SUD") ? "nord" : "sud";
    const indexDebutAdverse = (campAdverse === "nord") ? 0 : 7;
    const indexFinAdverse = (campAdverse === "nord") ? 6 : 13;

    if(dernierIndex < indexDebutAdverse || dernierIndex > indexFinAdverse){
        return;
    }

    let grainesRecoltes = 0;
    let indexActuel = dernierIndex;
    let caseAVider = [];

    while(indexActuel >= indexDebutAdverse && indexActuel <= indexFinAdverse){
        let contenuCase = plateau[indexActuel];
        
        if(contenuCase === 2 || contenuCase === 3 || contenuCase === 4){
            grainesRecoltes += contenuCase;
            caseAVider.push(indexActuel);

            if (campAdverse === "nord"){
                indexActuel--;
            } else {
                indexActuel++;
            }
        } else {
            break; 
        }
    }

    let totalGrainesAdversaire = 0;
    for(let i = indexDebutAdverse; i <= indexFinAdverse; i++){
        totalGrainesAdversaire += plateau[i];
    }

    if(grainesRecoltes === totalGrainesAdversaire){
        return;
    }

    if(grainesRecoltes > 0){
        caseAVider.forEach(index => {
            plateau[index] = 0;
        });

        if(tour === "SUD"){
            scoreSud += grainesRecoltes;
        } else {
            scoreNord += grainesRecoltes;
        }
    }

    verifierFinPartie();
}

function adversaireAffame() {
    const indexDebutAdverse = (tour === "SUD") ? 0 : 7;
    const indexFinAdverse = (tour === "SUD") ? 6 : 13;
    
    for (let i = indexDebutAdverse; i <= indexFinAdverse; i++) {
        if (plateau[i] > 0) return false;
    }
    return true;
}

function coupNourritAdversaire(indexClique) {
    let graines = plateau[indexClique];
    let indexActuel = indexClique;
    const caseDepart = indexClique;
    const indexDebutAdverse = (tour === "SUD") ? 0 : 7;
    const indexFinAdverse = (tour === "SUD") ? 6 : 13;
    
    let nourrit = false;

    while (graines > 0) {
        if (indexActuel >= 0 && indexActuel <= 5) indexActuel++;
        else if (indexActuel === 6) indexActuel = 13;
        else if (indexActuel >= 8 && indexActuel <= 13) indexActuel--;
        else if (indexActuel === 7) indexActuel = 0;

        if (indexActuel === caseDepart) continue;

        if (indexActuel >= indexDebutAdverse && indexActuel <= indexFinAdverse) {
            nourrit = true;
        }
        graines--;
    }
    return nourrit;
}

function verifierFinPartie() {
    if(scoreSud >= 40){
        alert("Félicitations ! Le joueur SUD a gagné !");
        jeuActif = false;
        return;
    } else if(scoreNord >= 40){
        alert("Félicitations ! Le joueur NORD a gagné !");
        jeuActif = false;
        return;
    }

    let grainesTotales = plateau.reduce((a, b) => a + b, 0);
    if (grainesTotales < 10) {
        if (scoreSud > scoreNord) alert(`Fin de partie ! Victoire de SUD (${scoreSud} contre ${scoreNord})`);
        else if (scoreNord > scoreSud) alert(`Fin de partie ! Victoire de NORD (${scoreNord} contre ${scoreSud})`);
        else alert("Match nul !");
        jeuActif = false;
    }
}

chargerEtatPartie();
setInterval(chargerEtatPartie, 1000);