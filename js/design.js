const $tabsButtons = document.querySelectorAll('.tab-btn');
const $tabsPanes = document.querySelectorAll('.tab-pane');

const $radioVisitor = document.querySelector('.input_visitor');
const $radioFormation = document.querySelector('.input_formation');
const $zoneVisitor = document.querySelector('#zone-visite');
const $zoneFormation = document.querySelector('#zone-formation');
const $listVisitor = document.querySelector('#select-visite');
const $listFormation = document.querySelector('#select-formation');

/*--- bouton entrée et sortie ---*/
$tabsButtons.forEach(button => {
  button.addEventListener('click', () => {
    $tabsButtons.forEach(btn => btn.classList.remove('active'));
    $tabsPanes.forEach(pane => pane.classList.remove('active'));

    button.classList.add('active');
    
    const targetId = button.getAttribute('data-target');
    document.getElementById(targetId).classList.add('active');
  });
});

/*--- affichage liste formation/visite ---*/
$radioVisitor.addEventListener('change', () => {

  if($radioVisitor.checked){
    $zoneVisitor.style.display = 'block';
    $listVisitor.required = true;

    $zoneFormation.style.display = 'none';
    $listFormation.required = false;
  };
});

$radioFormation.addEventListener('change', () => {

    if($radioFormation.checked){
      $zoneFormation.style.display = 'block';
      $listFormation.required = true;

      $zoneVisitor.style.display = 'none';
      $listVisitor.required = false;
    };
  });