const decInput = document.getElementById('decInput');
const binOut = document.getElementById('binOut');
const hexOut = document.getElementById('hexOut');
const octOut = document.getElementById('octOut');
const bitsGrid = document.getElementById('bitsGrid');

function updateFromNumber(num) {
  num = Math.max(0, Math.min(255, Number(num) || 0));
  decInput.value = num;

  const binStr = num.toString(2).padStart(8, '0');
  binOut.textContent = binStr;
  hexOut.textContent = num.toString(16).toUpperCase().padStart(2, '0');
  octOut.textContent = num.toString(8);

  renderBits(binStr);
}

function renderBits(binStr) {
  bitsGrid.innerHTML = '';
  for (let i = 0; i < 8; i++) {
    const bitVal = binStr[i];
    const weight = Math.pow(2, 7 - i);

    const bitEl = document.createElement('div');
    bitEl.className = `bit ${bitVal === '1' ? 'active' : ''}`;
    bitEl.innerHTML = `
      <span class="bit-val">${bitVal}</span>
      <span class="bit-weight">${weight}</span>
    `;

    bitEl.addEventListener('click', () => {
      const currentNum = Number(decInput.value) || 0;
      const toggledNum = currentNum ^ weight; // Побитовое XOR для переключения
      updateFromNumber(toggledNum);
    });

    bitsGrid.appendChild(bitEl);
  }
}

decInput.addEventListener('input', (e) => {
  updateFromNumber(e.target.value);
});

// Инициализация при запуске
updateFromNumber(42);
