const urlApi = "https://ingrwf13.cepegra-frontend.xyz/wp_6/wp-json/quivala/v1"
const $myForm = document.querySelector("#form-visiteur")
const $exitForm = document.querySelector("#form-sortie");

/*---  entrée des donnée des visiteurs  ---*/
$myForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const dataForm = new FormData($myForm);
  const newData = Object.fromEntries(dataForm);
  
  //console.log(newdata);
  
  const dataVisitor = {
    nom: newData['visiteur-nom'],
    prenom: newData['visiteur-prenom'],
    email: newData['visiteur-email'],
    type: "Standard",
    details: 1,
    date: new Date().toISOString().split('T')[0],
    heure_entree: new Date().toLocaleTimeString('fr-FR', {hour: '2-digit', minute: '2-digit'})
  }
  //console.log(dataVisitor);

  const args = {
    method: 'POST',
    headers: {
      "Content-Type" : "application/json"
    },
    body: JSON.stringify(dataVisitor)
  }
  
  try {
    let resp = await fetch(`${urlApi}/entree`, args)
    const dataJson = await resp.json();
    console.log(dataJson);
    }
  catch (err) {console.log(err)}

});


 /*---  sortie des donnée des visiteurs  ---*/
$exitForm.addEventListener('submit', async (e) => {
  e.preventDefault();

  const dataForm = new FormData($exitForm);
  const newData = Object.fromEntries(dataForm);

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
    let resp = await fetch(`${urlApi}/sortie`, args)
    const dataJson = await resp.json();
    console.log(dataJson);
    }
  catch (err) {console.log(err)}
});