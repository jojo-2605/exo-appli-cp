const urlApi = "https://ingrwf13.cepegra-frontend.xyz/wp_6/wp-json/quivala/v1"
const urlApiwp = "https://ingrwf13.cepegra-frontend.xyz/wp_6/wp-json/wp/v2"
const $myForm = document.querySelector("#form-visiteur")
const $exitForm = document.querySelector("#form-sortie");
const $listVisitorMain = document.querySelector('#select-visite');
const $listFormationMain = document.querySelector('#select-formation');

/*---  entrée des donnée des visiteurs  ---*/
$myForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const dataForm = new FormData($myForm);
  const newData = Object.fromEntries(dataForm);
  //console.log(newdata);

  let typeVisite = "Standard";
  let detailsId = 0;
  
  if(document.querySelector('.input_visitor').checked){
    typeVisite = 'Personnel';
    detailsId = $listVisitorMain.value;
  }else if (document.querySelector('.input_formation').checked){
    typeVisite = "Formation";
    detailsId = $listFormationMain.value;
  }
  
  const dataVisitor = {
    nom: newData['visiteur-nom'],
    prenom: newData['visiteur-prenom'],
    email: newData['visiteur-email'],
    type: typeVisite,
    details: parseInt(detailsId),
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

/*--- implémenter les formation et personnel dans la liste ---*/
//personel
const optPersonnel = async () => {
  try {
    let resp = await fetch(`${urlApiwp}/personnel`)
    const dataJson = await resp.json();
    console.log(dataJson);

    dataJson.forEach( personne => {
    const opt = document.createElement('option');
    opt.value = personne.id;
    opt.textContent = `${personne.acf.personnel_nom} ${personne.acf.personnel_prenom}`;

    $listVisitorMain.appendChild(opt);
    });
    }
  catch (err) {console.log(err)};
};

optPersonnel();

//formation
const optFormation = async () => {
  try {
    let resp = await fetch(`${urlApiwp}/formation`)
    const dataJson = await resp.json();
    console.log(dataJson);

    dataJson.forEach( formation => {
    const opt = document.createElement('option');
    opt.value = formation.id;
    opt.textContent = `${formation.acf.formation_nom} - Local ${formation.acf.formation_local}`;

    $listFormationMain.appendChild(opt);
    });
    }
  catch (err) {console.log(err)};
};

optFormation();