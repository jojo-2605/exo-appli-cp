function afficherBadge(donnees) {
  // 1. Sécurité : Vérification des données
  if (!donnees) return;

  // 2. Préparation des variables
  const prenom = (donnees.prenom || '').trim();
  const nom = (donnees.nom || '').trim();
  const nomComplet = `${prenom} ${nom}`.trim() || 'Visiteur';

  const idVisiteur = `ID: ${donnees['id-visiteur'] || '--'}`;
  const motif = donnees.details_nom || donnees.type || '--';
  const local = donnees.local || "À préciser à l'accueil";

  // 3. Injection dans le HTML
  document.getElementById('badge-nom-prenom').textContent = nomComplet;
  document.getElementById('badge-id').textContent = idVisiteur;
  document.getElementById('badge-motif').textContent = motif;
  document.getElementById('badge-local').textContent = local;

  // 4. Bascule de l'affichage
  document.getElementById('form-visiteur').style.display = 'none';
  document.getElementById('badge-visiteur').style.display = 'block';
}

document.addEventListener('DOMContentLoaded', () => {
  const btnTerminer = document.getElementById('btn-retour-accueil');
  
  if (btnTerminer) {
    btnTerminer.addEventListener('click', () => {
      // 1. Masquer le badge
      document.getElementById('badge-visiteur').style.display = 'none';

      // 2. Réafficher et réinitialiser le formulaire
      const formulaire = document.getElementById('form-visiteur');
      if (formulaire) {
        formulaire.reset();
        formulaire.style.display = 'block';
      }
    });
  }
});