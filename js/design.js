const $tabsButtons = document.querySelectorAll('.tab-btn');
const $tabsPanes = document.querySelectorAll('.tab-pane');

$tabsButtons.forEach(button => {
  button.addEventListener('click', () => {
    $tabsButtons.forEach(btn => btn.classList.remove('active'));
    $tabsPanes.forEach(pane => pane.classList.remove('active'));

    button.classList.add('active');
    
    const targetId = button.getAttribute('data-target');
    document.getElementById(targetId).classList.add('active');
  });
});