const nameAInput = document.getElementById('nameA');
const nameBInput = document.getElementById('nameB');
const checkBtn = document.getElementById('checkBtn');
const retryBtn = document.getElementById('retryBtn');
const resultBox = document.getElementById('resultBox');
const pairLabel = document.getElementById('pairLabel');
const percentageEl = document.getElementById('percentage');
const progressFill = document.getElementById('progressFill');
const messageEl = document.getElementById('message');

let animationTimer;

function getMessage(score) {
  if (score >= 85) return 'Wah, cocok banget! Langsung gas aja ini mah.';
  if (score >= 65) return 'Lumayan serasi, tinggal dijaga komunikasinya.';
  if (score >= 40) return 'Masih ada peluang, butuh usaha ekstra dikit.';
  if (score >= 20) return 'Hmm agak tipis sih, tapi namanya juga nasib.';
  return 'Waduh, coba pencet ulang aja biar hasilnya naik!';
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

  // Reset bar sebelum animasi jalan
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
retryBtn.addEventListener('click', calculateLove);