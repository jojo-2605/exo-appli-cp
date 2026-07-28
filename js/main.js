/* ==========================================================================
   1. CONFIGURATION INITIALE & SÉLECTION DES ÉLÉMENTS DOM
   ========================================================================== */

// URLs de base des endpoints API REST WordPress (Plugin Quivala & WP natif)
const urlApi = "https://ingrwf13.cepegra-frontend.xyz/wp_6/wp-json/quivala/v1";
const urlApiwp = "https://ingrwf13.cepegra-frontend.xyz/wp_6/wp-json/wp/v2";

// Récupération des formulaires du HTML
const $myForm = document.querySelector("#form-visiteur");      // Formulaire de création / d'entrée
const $exitForm = document.querySelector("#form-sortie");       // Formulaire de sortie

// Récupération des listes déroulantes (<select>)
const $listVisitorMain = document.querySelector('#select-visite');   // Select pour choisir le personnel
const $listFormationMain = document.querySelector('#select-formation'); // Select pour choisir la formation


/* ==========================================================================
   2. GESTION DE L'ENTRÉE D'UN VISITEUR (Soumission du formulaire)
   ========================================================================== */

$myForm.addEventListener('submit', async (e) => {
  // Empêche le rechargement automatique de la page lors de la soumission
  e.preventDefault();
  
  // Conversion automatique des champs du formulaire en un objet JavaScript manipulable
  const dataForm = new FormData($myForm);
  const newData = Object.fromEntries(dataForm);

  // Valeurs par défaut pour cibler le bon destinataire de la visite
  let typeVisite = "Standard";
  let detailsId = 0;
  let detailsTexte = "";
  
  // Vérification de la radio-button cochée (Visite d'un Membre du Personnel OR une Formation)
  if(document.querySelector('.input_visitor').checked){
    typeVisite = 'Personnel';
    detailsId = $listVisitorMain.value; // Récupère l'ID WordPress du membre du personnel
    detailsTexte = $listVisitorMain.options[$listVisitorMain.selectedIndex]?.text; // Récupère son Nom/Prénom affiché
  } else if (document.querySelector('.input_formation').checked){
    typeVisite = "Formation";
    detailsId = $listFormationMain.value; // Récupère l'ID WordPress de la formation
    detailsTexte = $listFormationMain.options[$listFormationMain.selectedIndex]?.text; // Récupère le nom de la formation
  }
  
  // Structure de l'objet JS à envoyer au backend (format attendu par quivala/v1/entree)
  const dataVisitor = {
    nom: newData['visiteur-nom'],
    prenom: newData['visiteur-prenom'],
    email: newData['visiteur-email'],
    type: typeVisite,
    details: parseInt(detailsId),
    date: new Date().toISOString().split('T')[0], // Date actuelle format YYYY-MM-DD
    heure_entree: new Date().toLocaleTimeString('fr-FR', {hour: '2-digit', minute: '2-digit'}) // Heure actuelle HH:MM
  }

  // Préparation de la requête HTTP POST
  const args = {
    method: 'POST',
    headers: {
      "Content-Type" : "application/json"
    },
    body: JSON.stringify(dataVisitor) // Conversion de l'objet JS en JSON texte
  }
  
  try {
    // Envoi des données vers le plugin WordPress via l'endpoint /entree
    let resp = await fetch(`${urlApi}/entree`, args);
    const dataJson = await resp.json();
    console.log(dataJson);

    // Si la requête a réussi (code HTTP 200)
    if (resp.ok) {
      // Génère le badge à l'écran en combinant la réponse JSON et le nom lisible récupéré dans la liste
      afficherBadge({ ...dataJson.visite, details_nom: detailsTexte });
    }
  } catch (err) {
    console.log(err);
  }
});


/* ==========================================================================
   3. GESTION DE LA SORTIE D'UN VISITEUR
   ========================================================================== */

$exitForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  // Extraction des données du formulaire de sortie
  const dataForm = new FormData($exitForm);
  const newData = Object.fromEntries(dataForm);

  // Construction des identifiants requis pour marquer la fin de visite
  const dataVisitor = {
    email: newData['sortie-email'],
    id_visiteur: newData['sortie-id']
  }

  const args = {
    method: 'POST',
    headers: {
      "Content-Type" : "application/json"
    },
    body: JSON.stringify(dataVisitor)
  }

  try {
    // Envoi au plugin WordPress sur l'endpoint /sortie pour fermer le mouvement
    let resp = await fetch(`${urlApi}/sortie`, args);
    const dataJson = await resp.json();
    console.log(dataJson);
  } catch (err) {
    console.log(err);
  }
});


/* ==========================================================================
   4. CHARGEMENT DYNAMIQUE DES DONNÉES DE SÉLECTION (<select>)
   ========================================================================== */

// A. Remplissage de la liste des Membres du Personnel
const optPersonnel = async () => {
  try {
    // Appel direct de l'API REST native de WordPress pour récupérer le Custom Post Type "personnel"
    let resp = await fetch(`${urlApiwp}/personnel`);
    const dataJson = await resp.json();
    console.log(dataJson);

    // Parcourt la liste des personnes reçues
    dataJson.forEach( personne => {
      const opt = document.createElement('option');
      opt.value = personne.id; // Stocke l'ID en valeur masquée
      opt.textContent = `${personne.acf.personnel_nom} ${personne.acf.personnel_prenom}`; // Affiche le nom/prénom

      $listVisitorMain.appendChild(opt); // Injecte l'option dans le <select>
    });
  } catch (err) {
    console.log(err);
  }
};

// Exécution immédiate au chargement de la page
optPersonnel();


// B. Remplissage de la liste des Formations
const optFormation = async () => {
  try {
    // Appel de l'API REST native de WP pour le Custom Post Type "formation"
    let resp = await fetch(`${urlApiwp}/formation`);
    const dataJson = await resp.json();
    console.log(dataJson);

    // Parcourt la liste des formations
    dataJson.forEach( formation => {
      const opt = document.createElement('option');
      opt.value = formation.id; // Stocke l'ID de la formation
      
      // /!\ REMARQUE IMPORTANTE : C'est ici que tu récupères déjà le local pour l'affichage de la liste !
      opt.textContent = `${formation.acf.formation_nom}`;

      $listFormationMain.appendChild(opt); // Injecte l'option dans le <select>
    });
  } catch (err) {
    console.log(err);
  }
};

// Exécution immédiate au chargement de la page
optFormation();