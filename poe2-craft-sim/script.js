const BASES = {
  bow: {
    name: 'Gemini Bow',
    type: 'Боевой лук • Item Level: 82',
    implicit: 'Добавляет 1 дополнительную стрелу',
    mods: [
      { id: 'phys_pct', text: '+{val}% к физическому урону', tiers: [[150, 179], [110, 149], [70, 109], [40, 69]] },
      { id: 'flat_phys', text: 'Добавляет от {val} физического урона', tiers: [[35, 65], [22, 45], [14, 28], [6, 15]] },
      { id: 'flat_light', text: 'Добавляет от 1 до {val} урона молнией', tiers: [[140, 185], [95, 139], [55, 94], [25, 54]] },
      { id: 'aspd', text: '+{val}% к скорости атаки', tiers: [[23, 27], [18, 22], [13, 17], [8, 12]] },
      { id: 'crit_chance', text: '+{val}% к шансу критического удара', tiers: [[3.5, 4.5], [2.5, 3.4], [1.5, 2.4], [0.8, 1.4]], float: true },
      { id: 'proj_lvl', text: '+{val} к уровню всех камней снарядов', tiers: [[4, 4], [3, 3], [2, 2], [1, 1]] }
    ]
  },
  wand: {
    name: 'Siphoning Wand',
    type: 'Жезл • Item Level: 82',
    implicit: 'Дарует умение: Power Siphon',
    mods: [
      { id: 'spell_dmg', text: '+{val}% к урону от чар', tiers: [[95, 119], [70, 94], [45, 69], [25, 44]] },
      { id: 'cast_speed', text: '+{val}% к скорости сотворения чар', tiers: [[25, 30], [19, 24], [13, 18], [8, 12]] },
      { id: 'spell_lvl', text: '+{val} к уровню всех камней чар', tiers: [[4, 4], [3, 3], [2, 2], [1, 1]] },
      { id: 'mana', text: '+{val} к максимуму маны', tiers: [[140, 175], [100, 139], [65, 99], [35, 64]] },
      { id: 'spell_crit', text: '+{val}% к шансу крита чарами', tiers: [[75, 95], [55, 74], [35, 54], [18, 34]] },
      { id: 'mana_regen', text: '+{val}% к регенерации маны', tiers: [[55, 70], [40, 54], [25, 39], [12, 24]] }
    ]
  },
  chest: {
    name: 'Expert Waxed Jacket',
    type: 'Нательный доспех • Item Level: 82',
    implicit: '+15% к скорости восстановления уклонения',
    mods: [
      { id: 'life', text: '+{val} к максимуму здоровья', tiers: [[145, 175], [110, 144], [75, 109], [45, 74]] },
      { id: 'ev_es_pct', text: '+{val}% к уклонению и энергощиту', tiers: [[95, 115], [70, 94], [45, 69], [25, 44]] },
      { id: 'fire_res', text: '+{val}% к сопротивлению огню', tiers: [[41, 45], [33, 40], [24, 32], [15, 23]] },
      { id: 'cold_res', text: '+{val}% к сопротивлению холоду', tiers: [[41, 45], [33, 40], [24, 32], [15, 23]] },
      { id: 'light_res', text: '+{val}% к сопротивлению молнии', tiers: [[41, 45], [33, 40], [24, 32], [15, 23]] },
      { id: 'spirit', text: '+{val} к духу (Spirit)', tiers: [[45, 55], [35, 44], [25, 34], [15, 24]] }
    ]
  }
};

const RARE_NAMES = ['Viper', 'Mirage', 'Gale', 'Storm', 'Doom', 'Spirit', 'Phoenix', 'Blight'];
const RARE_SUFFIXES = ['Song', 'Thirst', 'Bane', 'Strike', 'Wing', 'Fury', 'Call', 'Mark'];

let currentBaseKey = 'bow';
let activeOmen = null;
let item = { rarity: 'normal', name: BASES.bow.name, mods: [], corrupted: false };
let spent = {};
let stash = JSON.parse(localStorage.getItem('poe2Stash')) || [];

const baseSelect = document.getElementById('baseSelect');
const itemCard = document.getElementById('itemCard');
const itemNameEl = document.getElementById('itemName');
const itemBaseEl = document.getElementById('itemBase');
const itemImplicitEl = document.getElementById('itemImplicit');
const modsListEl = document.getElementById('modsList');
const corruptedTag = document.getElementById('corruptedTag');
const statusLog = document.getElementById('statusLog');
const statsBar = document.getElementById('statsBar');
const stashGrid = document.getElementById('stashGrid');

function randomRoll(min, max, isFloat = false) {
  return isFloat ? (Math.random() * (max - min) + min).toFixed(1) : Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateRandomMod(existingIds) {
  const pool = BASES[currentBaseKey].mods.filter(m => !existingIds.includes(m.id));
  if (pool.length === 0) return null;

  const template = pool[Math.floor(Math.random() * pool.length)];
  const tierIndex = Math.floor(Math.random() * template.tiers.length);
  const [min, max] = template.tiers[tierIndex];

  return {
    id: template.id,
    tier: tierIndex + 1,
    min,
    max,
    float: Boolean(template.float),
    templateText: template.text,
    val: randomRoll(min, max, template.float)
  };
}

function generateRareName() {
  return `${RARE_NAMES[Math.floor(Math.random() * RARE_NAMES.length)]} ${RARE_SUFFIXES[Math.floor(Math.random() * RARE_SUFFIXES.length)]}`;
}

function trackOrb(orbName) {
  spent[orbName] = (spent[orbName] || 0) + 1;
  const total = Object.values(spent).reduce((acc, n) => acc + n, 0);
  const details = Object.entries(spent).map(([k, v]) => `${k}: ${v}`).join(' | ');
  statsBar.textContent = `Потрачено сфер: ${total}${details ? ' (' + details + ')' : ''}`;
}

function toggleOmen(omenKey) {
  activeOmen = activeOmen === omenKey ? null : omenKey;
  document.querySelectorAll('.omen-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.omen === activeOmen);
  });
  statusLog.textContent = activeOmen ? `Активирован ритуал: ${activeOmen}` : 'Ритуал отключён.';
}

function consumeOmen() {
  activeOmen = null;
  document.querySelectorAll('.omen-btn').forEach(btn => btn.classList.remove('active'));
}

function resetItem() {
  const base = BASES[currentBaseKey];
  item = { rarity: 'normal', name: base.name, mods: [], corrupted: false };
  itemBaseEl.textContent = base.type;
  itemImplicitEl.textContent = base.implicit;
  render();
}

function applyOrb(type) {
  if (type === 'reset') {
    resetItem();
    statusLog.textContent = `Предмет очищен до базы ${BASES[currentBaseKey].name}.`;
    return;
  }

  if (item.corrupted) {
    statusLog.textContent = 'Невозможно применить: предмет осквернён (Corrupted)!';
    return;
  }

  if (type === 'transmute') {
    if (item.rarity !== 'normal') return (statusLog.textContent = 'Transmutation работает только на обычных предметах.');
    item.rarity = 'magic';
    item.name = `Augmented ${BASES[currentBaseKey].name}`;
    item.mods = [generateRandomMod([])];
    trackOrb('Transmutation');
    statusLog.textContent = 'Предмет улучшен до волшебного.';
  }

  if (type === 'augment') {
    if (item.rarity !== 'magic' || item.mods.length >= 2) return (statusLog.textContent = 'Augmentation добавляет 2-е свойство волшебному предмету.');
    item.mods.push(generateRandomMod(item.mods.map(m => m.id)));
    trackOrb('Augmentation');
    statusLog.textContent = 'Добавлено второе свойство.';
  }

  if (type === 'regal') {
    if (item.rarity !== 'magic') return (statusLog.textContent = 'Regal Orb применяется только к волшебным предметам.');
    item.rarity = 'rare';
    item.name = generateRareName();
    item.mods.push(generateRandomMod(item.mods.map(m => m.id)));
    trackOrb('Regal');
    statusLog.textContent = 'Предмет улучшен до редкого!';
  }

  if (type === 'alchemy') {
    if (item.rarity !== 'normal') return (statusLog.textContent = 'Alchemy Orb применяется только к обычным предметам.');
    item.rarity = 'rare';
    item.name = generateRareName();
    item.mods = [];
    for (let i = 0; i < 4; i++) item.mods.push(generateRandomMod(item.mods.map(m => m.id)));
    trackOrb('Alchemy');
    statusLog.textContent = 'Предмет превращён в редкий с 4 свойствами.';
  }

  if (type === 'exalted') {
    if (item.rarity !== 'rare' || item.mods.length >= 6) return (statusLog.textContent = 'Exalted Orb требует редкий предмет с менее чем 6 свойствами.');
    const count = activeOmen === 'greater_exalt' && item.mods.length <= 4 ? 2 : 1;
    for (let i = 0; i < count; i++) {
      const mod = generateRandomMod(item.mods.map(m => m.id));
      if (mod) item.mods.push(mod);
    }
    trackOrb('Exalted');
    if (activeOmen === 'greater_exalt') {
      trackOrb('Omen of Greater Exaltation');
      consumeOmen();
      statusLog.textContent = 'Greater Exaltation сработал: добавлено сразу 2 свойства!';
    } else {
      statusLog.textContent = 'Добавлено новое редкое свойство!';
    }
  }

  if (type === 'chaos') {
    if (item.rarity !== 'rare' || item.mods.length === 0) return (statusLog.textContent = 'Chaos Orb заменяет 1 свойство на редком предмете.');
    let removeIdx = Math.floor(Math.random() * item.mods.length);

    if (activeOmen === 'whittling') {
      // Находим индекс мода с самым большим числом тира (например, T4 хуже T1)
      let worstTier = -1;
      item.mods.forEach((m, idx) => {
        if (typeof m.tier === 'number' && m.tier > worstTier) {
          worstTier = m.tier;
          removeIdx = idx;
        }
      });
      trackOrb('Omen of Whittling');
      consumeOmen();
      statusLog.textContent = `Omen of Whittling: удалён худший тир (T${worstTier}) и добавлено новое свойство!`;
    } else {
      statusLog.textContent = 'Chaos Orb заменил одно случайное свойство на новое.';
    }

    item.mods.splice(removeIdx, 1);
    item.mods.push(generateRandomMod(item.mods.map(m => m.id)));
    trackOrb('Chaos');
  }

  if (type === 'annul') {
    if (item.mods.length === 0) return (statusLog.textContent = 'На предмете нет свойств для удаления.');
    item.mods.splice(Math.floor(Math.random() * item.mods.length), 1);
    trackOrb('Annulment');
    statusLog.textContent = 'Orb of Annulment удалил одно случайное свойство.';
  }

  if (type === 'divine') {
    if (item.mods.length === 0) return (statusLog.textContent = 'На предмете нет числовых свойств для реролла.');
    item.mods.forEach(m => {
      if (m.min !== undefined) m.val = randomRoll(m.min, m.max, m.float);
    });
    trackOrb('Divine');
    statusLog.textContent = 'Divine Orb обновил числовые значения внутри тиров.';
  }

  if (type === 'vaal') {
    item.corrupted = true;
    trackOrb('Vaal');
    const roll = Math.random();
    if (roll < 0.35) {
      statusLog.textContent = 'Vaal Orb: ничего не изменилось, но предмет осквернён.';
    } else if (roll < 0.7 && item.rarity === 'rare') {
      item.mods = [];
      const count = 4 + Math.floor(Math.random() * 3);
      for (let i = 0; i < count; i++) item.mods.push(generateRandomMod(item.mods.map(m => m.id)));
      statusLog.textContent = 'Vaal Orb: полный реролл всех свойств!';
    } else {
      item.mods.unshift({
        id: 'vaal_enchant',
        tier: 'VAAL',
        templateText: '+{val}% к эффективности усилений персонажа',
        val: randomRoll(8, 15)
      });
      statusLog.textContent = 'Vaal Orb: добавлено особое осквернённое свойство!';
    }
  }

  render();
}

function render() {
  itemCard.className = `item-card ${item.rarity}`;
  itemNameEl.textContent = item.name;
  corruptedTag.classList.toggle('hidden', !item.corrupted);

  if (item.mods.length === 0) {
    modsListEl.innerHTML = '<div class="empty-hint">Нет свойств</div>';
    return;
  }

  modsListEl.innerHTML = item.mods.map(m => {
    const formatted = m.templateText.replace('{val}', m.val);
    const tierBadge = m.tier === 'VAAL' ? 'VAAL' : `T${m.tier}`;
    return `<div class="mod-line"><span>${formatted}</span><span class="mod-tier">${tierBadge}</span></div>`;
  }).join('');
}

function renderStash() {
  if (stash.length === 0) {
    stashGrid.innerHTML = '<div class="empty-hint">Пока пусто. Нажмите «Сохранить в Тайник», чтобы записать удачный предмет.</div>';
    return;
  }

  stashGrid.innerHTML = stash.map(entry => `
    <div class="stash-item ${entry.rarity}">
      <div class="stash-item-title">${entry.name} (${entry.baseName})</div>
      ${entry.mods.map(line => `<div>• ${line}</div>`).join('')}
    </div>
  `).join('');
}

baseSelect.addEventListener('change', (e) => {
  currentBaseKey = e.target.value;
  resetItem();
  statusLog.textContent = `Выбрана база: ${BASES[currentBaseKey].name}`;
});

document.getElementById('saveStashBtn').addEventListener('click', () => {
  if (item.mods.length === 0) return (statusLog.textContent = 'Нельзя сохранить пустой предмет без свойств.');
  stash.unshift({
    name: item.name,
    baseName: BASES[currentBaseKey].name,
    rarity: item.rarity,
    mods: item.mods.map(m => `${m.templateText.replace('{val}', m.val)} [T${m.tier}]`)
  });
  localStorage.setItem('poe2Stash', JSON.stringify(stash));
  renderStash();
  statusLog.textContent = 'Предмет сохранён в Тайник!';
});

document.getElementById('clearStashBtn').addEventListener('click', () => {
  stash = [];
  localStorage.removeItem('poe2Stash');
  renderStash();
});

document.querySelectorAll('.orb-btn').forEach(btn => {
  btn.addEventListener('click', () => applyOrb(btn.dataset.orb));
});

document.querySelectorAll('.omen-btn').forEach(btn => {
  btn.addEventListener('click', () => toggleOmen(btn.dataset.omen));
});

resetItem();
renderStash();
