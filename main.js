// ---------- Terminal typing signature ----------
// Revela as linhas do terminal em sequência e repete o ciclo.
const lines = document.querySelectorAll('#termBody .terminal__line');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function revealLines(){
  lines.forEach(l => l.classList.remove('is-done'));
  if(reduceMotion){
    lines.forEach(l => l.classList.add('is-done'));
    return;
  }
  lines.forEach((line, i) => {
    setTimeout(() => line.classList.add('is-done'), i * 480);
  });
}

revealLines();
if(!reduceMotion){
  setInterval(revealLines, lines.length * 480 + 2200);
}

// ---------- Foto do Sobre Mim: fallback caso a imagem ainda não exista ----------
// Se o arquivo definido no src da <img id="aboutPhoto"> não for encontrado,
// mostra um placeholder explicando onde colocar a foto.
function handleMissingPhoto(imgEl){
  imgEl.style.display = 'none';
  const placeholder = imgEl.nextElementSibling;
  if(placeholder){
    placeholder.style.display = 'flex';
  }
}