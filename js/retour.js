document.addEventListener('DOMContentLoaded', () => {
  let visiteurActuel = null;

  // 1. Éléments du DOM (Blocs)
  const $formEntree = document.querySelector('#form-visiteur');
  const $zoneRetourId = document.querySelector('#zone-retour-id');
  const $zoneRetourConf = document.querySelector('#zone-retour-confirmation');
  
  // Forms & Inputs
  const $formRecherche = document.querySelector('#form-recherche-retour');
  const $inputRetourId = document.querySelector('#retour-id');
  const $msgStatut = document.querySelector('#message-statut-retour');

  // Textes dynamiques Étape 3
  const $msgBienvenue = document.querySelector('#retour-bienvenue');
  const $msgInfoVisite = document.querySelector('#retour-info-visite');

  // Boutons
  const $btnPasserRetour = document.querySelector('#btn-passer-retour');
  const $btnAnnulerRetour = document.querySelector('#btn-annuler-retour');
  const $btnRetourDebut = document.querySelector('#btn-retour-debut');
  const $btnMemeMotif = document.querySelector('#btn-meme-motif');
  const $btnAutreMotif = document.querySelector('#btn-autre-motif');
  const $btnValiderAutre = document.querySelector('#btn-valider-autre-motif');

  // Selects & Radios de la zone "Autre motif"
  const $zoneAutreChoix = document.querySelector('#zone-retour-autre-choix');
  const $radioVisitor = document.querySelector('.input_visitor_retour');
  const $radioFormation = document.querySelector('.input_formation_retour');
  const $zoneVisitor = document.querySelector('#zone-visite-retour');
  const $zoneFormation = document.querySelector('#zone-formation-retour');
  const $selectVisitor = document.querySelector('#select-visite-retour');
  const $selectFormation = document.querySelector('#select-formation-retour');

  // ---------------------------------------------------------------------------
  // 2. Gestion de la visibilité des blocs (Navigation UI)
  // ---------------------------------------------------------------------------
  const afficherVueStandard = () => {
    $zoneRetourId.style.display = 'none';
    $zoneRetourConf.style.display = 'none';
    $formEntree.style.display = 'block';
    $msgStatut.textContent = '';
    visiteurActuel = null;
  };

  $btnPasserRetour.addEventListener('click', () => {
    $formEntree.style.display = 'none';
    $zoneRetourId.style.display = 'block';
  });

  $btnAnnulerRetour.addEventListener('click', afficherVueStandard);
  $btnRetourDebut.addEventListener('click', afficherVueStandard);

  // Synchronisation des selects depuis main.js
  const copierOptions = () => {
    const $srcVisite = document.querySelector('#select-visite');
    const $srcFormation = document.querySelector('#select-formation');
    if ($srcVisite && $selectVisitor) $selectVisitor.innerHTML = $srcVisite.innerHTML;
    if ($srcFormation && $selectFormation) $selectFormation.innerHTML = $srcFormation.innerHTML;
  };

  // Affichage dynamique Visite vs Formation pour le nouveau motif
  if ($radioVisitor && $radioFormation) {
    $radioVisitor.addEventListener('change', () => {
      $zoneVisitor.style.display = 'block';
      $zoneFormation.style.display = 'none';
    });
    $radioFormation.addEventListener('change', () => {
      $zoneFormation.style.display = 'block';
      $zoneVisitor.style.display = 'none';
    });
  }

  // ---------------------------------------------------------------------------
  // 3. Appel API : Verification ID Visiteur
  // ---------------------------------------------------------------------------
  $formRecherche.addEventListener('submit', async (e) => {
    e.preventDefault();
    $msgStatut.textContent = 'Recherche en cours...';

    const idSaisi = $inputRetourId.value.trim();

    try {
      const resp = await fetch(`${urlApi}/retour`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id_visiteur: idSaisi })
      });

      const data = await resp.json();
      console.log(data);
      

      if (data.success && data.visiteur) {
        visiteurActuel = data.visiteur;
        $msgStatut.textContent = '';

        // Préparation texte de bienvenue
        $msgBienvenue.textContent = `Ravi de vous revoir, ${visiteurActuel.prenom} !`;
        if (visiteurActuel.derniere_visite) {
          $msgInfoVisite.textContent = `Dernier motif enregistré : ${data.visiteur.derniere_visite.details_nom}`;
        } else {
          $msgInfoVisite.textContent = '';
        }

        // Bascule vers Étape 3
        $zoneRetourId.style.display = 'none';
        $zoneRetourConf.style.display = 'block';
      } else {
        $msgStatut.style.color = 'red';
        $msgStatut.textContent = data.message || 'Identifiant non trouvé.';
      }
    } catch (err) {
      console.error(err);
      $msgStatut.style.color = 'red';
      $msgStatut.textContent = 'Erreur lors de la connexion au serveur.';
    }
  });

  // ---------------------------------------------------------------------------
  // 4. Validation entrée : Même motif
  // ---------------------------------------------------------------------------
  $btnMemeMotif.addEventListener('click', () => {
    if (!visiteurActuel) return;
    const type = visiteurActuel.derniere_visite ? visiteurActuel.derniere_visite.type : 'Standard';
    const details = visiteurActuel.derniere_visite ? visiteurActuel.derniere_visite.details : 0;
    
    validerEntreeRetour(type, details);
  });

  // ---------------------------------------------------------------------------
  // 5. Validation entrée : Nouveau motif
  // ---------------------------------------------------------------------------
  $btnAutreMotif.addEventListener('click', () => {
    copierOptions();
    $zoneAutreChoix.style.display = 'block';
  });

  $btnValiderAutre.addEventListener('click', () => {
    let type = "Standard";
    let details = 0;

    if ($radioVisitor.checked) {
      type = 'Personnel';
      details = $selectVisitor.value;
    } else if ($radioFormation.checked) {
      type = 'Formation';
      details = $selectFormation.value;
    } else {
      alert('Veuillez sélectionner un motif.');
      return;
    }

    if (!details) {
      alert('Veuillez sélectionner une option dans la liste.');
      return;
    }

    validerEntreeRetour(type, parseInt(details));
  });

  // ---------------------------------------------------------------------------
  // Helper : Envoi vers POST /entree
  // ---------------------------------------------------------------------------
  async function validerEntreeRetour(typeVisite, detailsId) {
    const dataVisitor = {
      nom: visiteurActuel.nom,
      prenom: visiteurActuel.prenom,
      email: visiteurActuel.email,
      type: typeVisite,
      details: detailsId,
      date: new Date().toISOString().split('T')[0],
      heure_entree: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
    };

    try {
      const resp = await fetch(`${urlApi}/entree`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(dataVisitor)
      });

      if (resp.ok) {
        $msgStatut.style.color = 'green';
        $msgStatut.textContent = 'Bonne visite ! Votre entrée est enregistrée.';
        setTimeout(() => {
          afficherVueStandard();
          $inputRetourId.value = '';
          $zoneAutreChoix.style.display = 'none';
        }, 2500);
      }
    } catch (err) {
      console.error(err);
      $msgStatut.style.color = 'red';
      $msgStatut.textContent = 'Erreur lors de la validation.';
    }
  }
});