const $formVisitor = document.querySelector('#form-visiteur');
const $messDiv = document.querySelector('#message-reponse');

$formVisitor.addEventListener('submit', e => {
  e.preventDefault();

  const lastname = document.getElementById('visiteur-nom').value;
  const firstname = document.getElementById('visiteur-prenom').value;
  const email = document.getElementById('visiteur-e-mail').value;

  console.log("Donnée saisie :", lastname, firstname, email);
  
});

const dataVisitor = {
  title: `${lastname} ${firstname}`,
  status: 'publish',
  acf: {
    'visiteur-nom': lastname,
    'visiteur-prenom': firstname,
    'visiteur-e-mail': email
  }
};