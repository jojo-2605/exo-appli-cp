const urlApi = "https://ingrwf13.cepegra-frontend.xyz/wp_6/wp-json/quivala/v1"
const $myForm = document.querySelector("#form-visiteur")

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

  const agrs = {
    method: 'POST',
    headers: {
      "Content-Type" : "application/json"
    },
    body: JSON.stringify(dataVisitor)
  }
  
  try {
    let resp = await fetch(`${urlApi}/entree`, agrs)
    const dataJson = await resp.json();
    console.log(dataJson);
    }
  catch (err) {console.log(err)}

});