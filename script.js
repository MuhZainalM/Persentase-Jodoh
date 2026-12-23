const nameAInput = document.getElementById('nameA');
const nameBInput = document.getElementById('nameB');
const checkBtn = document.getElementById('checkBtn');
const resultBox = document.getElementById('resultBox');
const pairLabel = document.getElementById('pairLabel');
const percentageEl = document.getElementById('percentage');
const progressFill = document.getElementById('progressFill');
const messageEl = document.getElementById('message');

let animationTimer;

function getMessage(score) {
  if (score <= 25) return '0% – 25%: Enggak cocok.';
  if (score <= 50) return '26% – 50%: Lumayan cocok, tapi masih butuh usaha.';
  if (score <= 75) return '51% – 75%: Cocok banget, tinggal dijaga komunikasinya.';
  return '76% – 100%: Jodoh nih, langsung gas!';
}

function calculateLove() {
  const nameA = nameAInput.value.trim();
  const nameB = nameBInput.value.trim();

  if (!nameA || !nameB) {
    alert('Isi kedua namanya dulu ya!');
    return;
  }

  // Random persentase dari 0 sampai 100
  const finalScore = Math.floor(Math.random() * 101);

  pairLabel.textContent = `${nameA} ♥ ${nameB}`;
  resultBox.classList.remove('hidden');

  progressFill.style.width = '0%';
  messageEl.textContent = 'Menghitung...';

  clearInterval(animationTimer);
  let current = 0;

  animationTimer = setInterval(() => {
    if (current >= finalScore) {
      clearInterval(animationTimer);
      percentageEl.textContent = `${finalScore}%`;
      progressFill.style.width = `${finalScore}%`;
      messageEl.textContent = getMessage(finalScore);
    } else {
      current += Math.ceil((finalScore - current) / 6);
      percentageEl.textContent = `${current}%`;
    }
  }, 30);
}

checkBtn.addEventListener('click', calculateLove);