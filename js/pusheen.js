(() => {
  'use strict';

  const room = document.getElementById('room');
  const roomItems = document.getElementById('room-items');
  const grid = document.getElementById('item-grid');
  const hint = document.getElementById('hint');
  const tools = document.getElementById('selection-tools');
  const toast = document.getElementById('toast');
  const clearButton = document.getElementById('clear-room');
  const saveButton = document.getElementById('save-room');
  const categories = document.querySelector('.categories');
  const roomCat = document.getElementById('pusheen-character');
  let roomOutfitNode = null;

  if (!room || !roomItems || !grid || !categories) {
    console.error('Pusheen room: не найдены обязательные элементы HTML.');
    return;
  }


  const items = [
    { id: 'bed', name: 'Кроватка', category: 'furniture', art: 'bed' },
    { id: 'sofa', name: 'Диван', category: 'furniture', art: 'sofa' },
    { id: 'chair', name: 'Кресло', category: 'furniture', art: 'chair' },
    { id: 'wardrobe', name: 'Шкаф', category: 'furniture', art: 'wardrobe' },
    { id: 'dresser', name: 'Комод', category: 'furniture', art: 'dresser' },
    { id: 'bookshelf', name: 'Книжный шкаф', category: 'furniture', art: 'bookshelf' },
    { id: 'table', name: 'Столик', category: 'furniture', art: 'table' },
    { id: 'rug', name: 'Пушистый ковёр', category: 'decor', art: 'rug' },
    { id: 'lamp', name: 'Лампа', category: 'decor', art: 'lamp' },
    { id: 'picture', name: 'Картина', category: 'decor', art: 'picture' },
    { id: 'garland', name: 'Гирлянда', category: 'decor', art: 'garland' },
    { id: 'mirror', name: 'Зеркало', category: 'decor', art: 'mirror' },
    { id: 'plant', name: 'Растение', category: 'plants', art: 'plant' },
    { id: 'flowers', name: 'Цветы', category: 'plants', art: 'flowers' },
    { id: 'cactus', name: 'Кактус', category: 'plants', art: 'cactus' },
    { id: 'teddy', name: 'Мишка', category: 'toys', art: 'teddy' },
    { id: 'ball', name: 'Клубочек', category: 'toys', art: 'ball' },
    { id: 'pusheen-plush', name: 'Игрушка-котик', category: 'toys', art: 'cat' }
  ];

  const art = {
    bed: '<rect x="13" y="39" width="94" height="43" rx="9" fill="#eaaec4" stroke="#8e6c72" stroke-width="3"/><path d="M17 47h86v27H17z" fill="#fff0f3"/><path d="M20 48h34v17H20zM59 48h40v17H59z" fill="#f7cfdd" stroke="#b88798" stroke-width="2"/><path d="M13 67h94v15H13z" fill="#e6a7bd" stroke="#8e6c72" stroke-width="3"/><path d="M22 82v8m76-8v8" stroke="#8e6c72" stroke-width="4" stroke-linecap="round"/>',
    sofa: '<rect x="12" y="39" width="96" height="42" rx="13" fill="#e8afc4" stroke="#8e6c72" stroke-width="3"/><rect x="21" y="30" width="78" height="35" rx="12" fill="#f8d9e4" stroke="#8e6c72" stroke-width="3"/><rect x="30" y="42" width="27" height="18" rx="7" fill="#fff2f4"/><rect x="64" y="42" width="27" height="18" rx="7" fill="#fff2f4"/><path d="M22 80v8m76-8v8" stroke="#8e6c72" stroke-width="4"/>',
    chair: '<path d="M34 47V28q0-10 12-10h34q12 0 12 10v19" fill="#f2c6d5" stroke="#8e6c72" stroke-width="3"/><rect x="24" y="44" width="78" height="35" rx="13" fill="#e8afc4" stroke="#8e6c72" stroke-width="3"/><path d="M34 78v12m58-12v12" stroke="#8e6c72" stroke-width="4"/><path d="M50 55q13-12 26 0" fill="none" stroke="#fff0f3" stroke-width="5"/>',
    wardrobe: '<rect x="25" y="12" width="70" height="78" rx="6" fill="#e9bda9" stroke="#8e6c72" stroke-width="3"/><path d="M60 13v76" stroke="#8e6c72" stroke-width="2"/><path d="M53 49h3m12 0h3" stroke="#8e6c72" stroke-width="4" stroke-linecap="round"/><path d="M32 90v5m56-5v5" stroke="#8e6c72" stroke-width="4"/>',
    dresser: '<rect x="18" y="31" width="84" height="57" rx="7" fill="#e7b5a2" stroke="#8e6c72" stroke-width="3"/><path d="M23 50h74M23 69h74" stroke="#8e6c72" stroke-width="2"/><path d="M55 41h10m-10 19h10m-10 18h10" stroke="#8e6c72" stroke-width="3" stroke-linecap="round"/><path d="M28 88v6m64-6v6" stroke="#8e6c72" stroke-width="4"/>',
    bookshelf: '<rect x="25" y="10" width="70" height="83" rx="5" fill="#e7b69f" stroke="#8e6c72" stroke-width="3"/><path d="M29 37h62M29 64h62" stroke="#8e6c72" stroke-width="3"/><path d="M36 17v18m13-18v18m-8 10v16m17-16v16m-14 10v17m20-17v17" stroke="#b27c91" stroke-width="8"/><path d="M29 93v3m62-3v3" stroke="#8e6c72" stroke-width="4"/>',
    table: '<path d="M17 45q48-28 96 0v9H17z" fill="#e8b99f" stroke="#8e6c72" stroke-width="3"/><path d="M29 54l-7 37m79-37 7 37" stroke="#8e6c72" stroke-width="5" stroke-linecap="round"/>',
    rug: '<ellipse cx="60" cy="59" rx="50" ry="30" fill="#fff0e9" stroke="#d7a8a9" stroke-width="3" stroke-dasharray="4 3"/><ellipse cx="60" cy="59" rx="39" ry="21" fill="#f9dce4"/>',
    lamp: '<path d="M35 43h50L76 17H44z" fill="#fff0c9" stroke="#8e6c72" stroke-width="3"/><path d="M60 43v35m-17 9h34q-3-13-17-13T43 87z" fill="#e8b69f" stroke="#8e6c72" stroke-width="3"/>',
    picture: '<rect x="22" y="10" width="76" height="83" rx="4" fill="#e6b99f" stroke="#8e6c72" stroke-width="4"/><rect x="30" y="18" width="60" height="67" fill="#fff1ed"/><path d="M43 63q17-31 34 0" fill="#f4c4d5" stroke="#9b7b80" stroke-width="3"/><circle cx="60" cy="40" r="10" fill="#f6d8a0"/>',
    garland: '<path d="M9 24q50 42 102 0" fill="none" stroke="#8e6c72" stroke-width="3"/><path d="M22 32l-5 12h12l-3-12m25 17-5 12h12l-3-12m25-1-5 12h12l-3-12m25-18-5 12h12l-3-12" fill="#f5c76e" stroke="#bd8e70" stroke-width="2"/>',
    mirror: '<ellipse cx="60" cy="49" rx="31" ry="39" fill="#c9e8ed" stroke="#b58b91" stroke-width="6"/><ellipse cx="60" cy="49" rx="22" ry="30" fill="#e9f8f8"/><path d="M47 67q10-15 21-33" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
    plant: '<path d="M60 53v37" stroke="#8e6c72" stroke-width="4"/><path d="M60 56Q19 55 27 25q30-1 33 31m0 9q39-1 36-31-28-1-36 31" fill="#9eaf78" stroke="#71815f" stroke-width="3"/><path d="M39 73h42l-6 22H45z" fill="#e8b4a6" stroke="#8e6c72" stroke-width="3"/>',
    flowers: '<path d="M60 49v43m-17-24 17 11 17-11" stroke="#78956d" stroke-width="4" fill="none"/><g fill="#e9a8bf" stroke="#a87a8b" stroke-width="2"><circle cx="43" cy="30" r="10"/><circle cx="57" cy="20" r="10"/><circle cx="70" cy="30" r="10"/><circle cx="57" cy="39" r="10"/></g><circle cx="57" cy="29" r="6" fill="#f4d27f"/><path d="M36 91h48l-7 9H43z" fill="#e8b4a6" stroke="#8e6c72" stroke-width="3"/>',
    cactus: '<path d="M49 91V38q0-13 12-13t12 13v53" fill="#9eb58a" stroke="#71815f" stroke-width="3"/><path d="M49 58H39q-8 0-8-9V42m42 16h10q8 0 8-9V42" fill="none" stroke="#71815f" stroke-width="9" stroke-linecap="round"/><path d="M37 91h49l-6 10H43z" fill="#e8b4a6" stroke="#8e6c72" stroke-width="3"/>',
    teddy: '<circle cx="40" cy="29" r="13" fill="#c99469" stroke="#8e6c72" stroke-width="3"/><circle cx="80" cy="29" r="13" fill="#c99469" stroke="#8e6c72" stroke-width="3"/><ellipse cx="60" cy="57" rx="34" ry="36" fill="#d8aa7f" stroke="#8e6c72" stroke-width="3"/><ellipse cx="60" cy="67" rx="16" ry="12" fill="#f5dfc8"/><circle cx="49" cy="52" r="3"/><circle cx="71" cy="52" r="3"/><ellipse cx="60" cy="62" rx="5" ry="4" fill="#8e6c72"/>',
    ball: '<circle cx="60" cy="57" r="36" fill="#7fb6d6" stroke="#64889d" stroke-width="3"/><path d="M33 47q28-25 54 0M35 67q25 24 51 0M60 22q-18 36 0 70" fill="none" stroke="#eaf6fa" stroke-width="4"/>',
    cat: '<path d="M30 42L28 20l22 12q13-7 26 0l21-12-2 24q12 35-8 51-13 12-29 12T29 93Q18 74 30 42Z" fill="#b9b5bd" stroke="#776d77" stroke-width="4"/><path d="M39 58l13-3m28 3 13-3" stroke="#89818b" stroke-width="4" stroke-linecap="round"/><circle cx="51" cy="67" r="3"/><circle cx="77" cy="67" r="3"/><path d="M58 77q6 6 12 0" fill="none" stroke="#655b64" stroke-width="3"/><path d="M48 35l7 9m13-10 2 10" stroke="#89818b" stroke-width="4"/>'
  };

  let selected = null;
  let drag = null;
  let toastTimer = null;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 1800);
  }

  function makeSvg(type) {
    return `<svg viewBox="0 0 120 110" aria-hidden="true" focusable="false">${art[type] || art.picture}</svg>`;
  }

  function renderCatalog(category = 'all') {
    grid.replaceChildren();
    items.filter(item => category === 'all' || item.category === category).forEach(item => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'item-card';
      button.innerHTML = `${makeSvg(item.art)}<span>${item.name}</span>`;
      button.addEventListener('click', () => addRoomItem(item));
      grid.appendChild(button);
    });
  }

  function selectObject(element) {
    if (selected) selected.classList.remove('selected');
    selected = element;
    if (selected) selected.classList.add('selected');
    tools.hidden = !selected;
    hint.textContent = selected ? 'Перетаскивай предмет мышкой или пальцем. Кнопки ниже помогут настроить его ♡' : 'Выбери предмет справа, затем перетащи его по комнате ♡';
  }

  function addRoomItem(item) {
    const element = document.createElement('div');
    element.className = 'room-object';
    element.dataset.itemId = item.id;
    element.setAttribute('role', 'img');
    element.setAttribute('aria-label', item.name);
    element.innerHTML = makeSvg(item.art);
    element.style.left = '50%';
    element.style.top = '68%';
    element.style.width = item.art === 'rug' ? '210px' : '116px';
    element.style.height = item.art === 'rug' ? '115px' : '108px';
    element.addEventListener('pointerdown', startDrag);
    element.addEventListener('click', event => {
      event.stopPropagation();
      selectObject(element);
    });
    roomItems.appendChild(element);
    selectObject(element);
    showToast(`${item.name} добавлено ♡`);
    if (typeof saveRoomLayout === 'function') saveRoomLayout();
  }

  function startDrag(event) {
    if (event.button !== undefined && event.button !== 0) return;
    const element = event.currentTarget;
    const rect = room.getBoundingClientRect();
    const itemRect = element.getBoundingClientRect();
    drag = { element, offsetX: event.clientX - itemRect.left - itemRect.width / 2, offsetY: event.clientY - itemRect.top - itemRect.height / 2, rect };
    selectObject(element);
    element.setPointerCapture(event.pointerId);
    event.preventDefault();
  }

  function moveDrag(event) {
    if (!drag) return;
    const { element, rect, offsetX, offsetY } = drag;
    const halfW = element.offsetWidth / 2;
    const halfH = element.offsetHeight / 2;
    const x = Math.min(rect.width - halfW, Math.max(halfW, event.clientX - rect.left - offsetX));
    const y = Math.min(rect.height - halfH, Math.max(halfH, event.clientY - rect.top - offsetY));
    element.style.left = `${(x / rect.width) * 100}%`;
    element.style.top = `${(y / rect.height) * 100}%`;
  }

  function stopDrag() { if (drag) { drag = null; if (typeof saveRoomLayout === 'function') saveRoomLayout(); } }

  categories.addEventListener('click', event => {
    const button = event.target.closest('.category');
    if (!button) return;
    categories.querySelectorAll('.category').forEach(category => category.classList.toggle('active', category === button));
    renderCatalog(button.dataset.category);
  });

  room.addEventListener('click', event => {
    if (event.target === room || event.target.classList.contains('floor')) selectObject(null);
  });
  window.addEventListener('pointermove', moveDrag);
  window.addEventListener('pointerup', stopDrag);
  window.addEventListener('pointercancel', stopDrag);

  document.getElementById('rotate-item').addEventListener('click', () => {
    if (!selected) return;
    const current = Number(selected.dataset.rotation || 0) + 15;
    selected.dataset.rotation = String(current);
    selected.style.rotate = `${current}deg`;
  });
  document.getElementById('smaller-item').addEventListener('click', () => resizeSelected(0.9));
  document.getElementById('bigger-item').addEventListener('click', () => resizeSelected(1.1));
  document.getElementById('delete-item').addEventListener('click', () => {
    if (!selected) return;
    selected.remove();
    selectObject(null);
  });

  function resizeSelected(factor) {
    if (!selected) return;
    const width = Math.min(280, Math.max(55, selected.offsetWidth * factor));
    const height = Math.min(240, Math.max(55, selected.offsetHeight * factor));
    selected.style.width = `${width}px`;
    selected.style.height = `${height}px`;
  }

  clearButton.addEventListener('click', () => {
    roomItems.replaceChildren();
    selectObject(null);
    showToast('Комната снова чистая ♡');
  });

  saveButton.addEventListener('click', () => {
    const layout = [...roomItems.children].map(element => ({
      itemId: element.dataset.itemId,
      left: element.style.left,
      top: element.style.top,
      width: element.style.width,
      height: element.style.height,
      rotation: element.dataset.rotation || '0'
    }));
    const blob = new Blob([JSON.stringify(layout, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'pusheen-room.json';
    link.click();
    URL.revokeObjectURL(url);
    showToast('Расстановка сохранена в файл ♡');
  });

  const PET_KEY = 'malvina-pusheen-pet-v1';
  const defaultPet = { xp: 0, hunger: 80, clean: 80, mood: 90, outfit: 'none', outfitX: 50, outfitY: 14, catRoomX: 50, catRoomY: 82, room: [], lastSeen: Date.now() };
  let pet = { ...defaultPet };
  try {
    const saved = JSON.parse(localStorage.getItem(PET_KEY) || 'null');
    if (saved && typeof saved === 'object') pet = { ...defaultPet, ...saved };
  } catch (error) { console.warn('Не удалось прочитать сохранение Пупка', error); }
  if (['halo', 'scarf', 'glasses'].includes(pet.outfit)) { pet.outfit = 'none'; pet.outfitX = 50; pet.outfitY = 14; }

  const petSvg = `
    <svg viewBox="0 0 240 190" role="img" aria-label="Круглый серый котик с открытыми глазами">
      <ellipse cx="120" cy="170" rx="78" ry="10" fill="#75656a" opacity=".16"/>
      <path d="M177 132 C207 116 229 130 222 151 C216 171 192 173 187 157 C184 148 195 143 202 150" fill="none" stroke="#a9a2a5" stroke-width="17" stroke-linecap="round"/>
      <path d="M42 77 Q35 31 78 37 L99 55 Q120 24 141 55 L163 37 Q204 31 198 78 Q211 113 190 147 Q169 172 120 172 Q71 172 50 147 Q29 115 42 77Z" fill="#b9b3b2" stroke="#716b70" stroke-width="4" stroke-linejoin="round"/>
      <path d="M43 76 Q35 31 78 37 L99 56 Q72 51 54 85Z" fill="#b9b3b2" stroke="#716b70" stroke-width="4" stroke-linejoin="round"/>
      <path d="M141 55 L163 37 Q204 31 198 78 Q180 57 154 60Z" fill="#b9b3b2" stroke="#716b70" stroke-width="4" stroke-linejoin="round"/>
      <path d="M54 91 Q78 72 120 75 Q163 72 187 91 Q198 125 179 148 Q157 165 120 165 Q82 165 61 148 Q42 125 54 91Z" fill="#f8f1ec"/>
      <path d="M78 45q9 10 8 22m18-27q8 10 7 20m35-20q-7 11-5 21m25-17q-8 10-7 21" fill="none" stroke="#898185" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="91" cy="105" rx="10" ry="13" fill="#51464a"/><ellipse cx="149" cy="105" rx="10" ry="13" fill="#51464a"/>
      <circle cx="94" cy="101" r="3.5" fill="#fff"/><circle cx="152" cy="101" r="3.5" fill="#fff"/>
      <path d="M113 120q7-7 14 0q-7 9-14 0Z" fill="#df91a2" stroke="#79636a" stroke-width="1.5"/>
      <path d="M120 128q-7 8-15 2m15-2q7 8 15 2" fill="none" stroke="#79636a" stroke-width="2.8" stroke-linecap="round"/>
      <ellipse cx="76" cy="122" rx="11" ry="6" fill="#efaeb7" opacity=".7"/><ellipse cx="164" cy="122" rx="11" ry="6" fill="#efaeb7" opacity=".7"/>
      <path d="M54 126l-19-4m19 12-20 2m152-10 19-4m-19 12 20 2" fill="none" stroke="#81777b" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M76 151v13m30 2v5m29-5v5m28-18v13" stroke="#716b70" stroke-width="5" stroke-linecap="round"/>
    </svg>`;

  if (roomCat) {
    roomCat.innerHTML = `${petSvg}<span>Пупок</span><div class="room-pet-outfit" aria-hidden="true"></div>`;
    roomOutfitNode = roomCat.querySelector('.room-pet-outfit');
    roomCat.setAttribute('aria-label', 'Пупок, котик');
    roomCat.title = 'Пупок — перетащи меня по комнате';
    roomCat.style.left = `${Number(pet.catRoomX ?? 50)}%`;
    roomCat.style.top = `${Number(pet.catRoomY ?? 82)}%`;
    roomCat.style.bottom = 'auto';
    roomCat.style.transform = 'translate(-50%, -50%)';
    let catDrag = null;
    roomCat.addEventListener('pointerdown', event => {
      if (event.button !== undefined && event.button !== 0) return;
      const bounds = room.getBoundingClientRect();
      const box = roomCat.getBoundingClientRect();
      catDrag = { bounds, dx: event.clientX - (box.left + box.width / 2), dy: event.clientY - (box.top + box.height / 2), pointerId: event.pointerId };
      roomCat.classList.add('dragging');
      event.preventDefault(); event.stopPropagation();
    });
    window.addEventListener('pointermove', event => {
      if (!catDrag || event.pointerId !== catDrag.pointerId) return;
      const halfW = roomCat.offsetWidth / 2;
      const halfH = roomCat.offsetHeight / 2;
      const x = Math.max(halfW, Math.min(catDrag.bounds.width - halfW, event.clientX - catDrag.bounds.left - catDrag.dx));
      const y = Math.max(halfH, Math.min(catDrag.bounds.height - halfH, event.clientY - catDrag.bounds.top - catDrag.dy));
      pet.catRoomX = +(x / catDrag.bounds.width * 100).toFixed(2);
      pet.catRoomY = +(y / catDrag.bounds.height * 100).toFixed(2);
      roomCat.style.left = `${pet.catRoomX}%`;
      roomCat.style.top = `${pet.catRoomY}%`;
    });
    const endCatDrag = event => {
      if (!catDrag || (event && event.pointerId !== catDrag.pointerId)) return;
      catDrag = null; roomCat.classList.remove('dragging'); savePet();
    };
    window.addEventListener('pointerup', endCatDrag);
    window.addEventListener('pointercancel', endCatDrag);
  }

  const petAvatar = document.getElementById('pet-avatar');
  const outfitNode = document.getElementById('pet-outfit');
  const petScene = document.getElementById('pet-scene');
  const bathEffects = document.getElementById('bath-effects');
  const petStage = document.getElementById('pet-stage');
  const petXp = document.getElementById('pet-xp');
  const growthBar = document.getElementById('pet-growth-bar');
  const petTabs = document.querySelector('.pet-tabs');
  const choiceGrid = document.getElementById('pet-choice-grid');
  const petActions = document.getElementById('pet-actions');
  const petTitle = document.getElementById('pet-panel-title');
  const petDescription = document.getElementById('pet-panel-description');
  const petFeedback = document.getElementById('pet-feedback');
  petAvatar.innerHTML = petSvg;
  petAvatar.appendChild(outfitNode);
  let currentPetTab = 'wardrobe';
  let actionTimer = null;

  const wardrobes = [
    { id: 'none', name: 'Без аксессуара', icon: '♡' },
    { id: 'bow', name: 'Бантик', icon: '🎀' },
    { id: 'crown', name: 'Корона', icon: '👑' },
    { id: 'flower', name: 'Цветочек', icon: '🌼' },
    { id: 'hat', name: 'Шапочка', icon: '🧢' },
    { id: 'star', name: 'Звёздочка', icon: '⭐' }
  ];

  function accessorySvg(id) {
    const drawings = {
      bow: '<path d="M60 31C43 9 17 12 23 35c5 18 25 12 37 1 12 11 32 17 37-1 6-23-20-26-37-4Z" fill="#ed78a8" stroke="#9d5577" stroke-width="4"/><circle cx="60" cy="34" r="8" fill="#ffe0eb" stroke="#9d5577" stroke-width="3"/>',
      crown: '<path d="M19 62 13 24 38 43 59 12 81 43 107 24 101 62Z" fill="#f6ce70" stroke="#9c754b" stroke-width="4" stroke-linejoin="round"/><path d="M20 63h80v13H20z" rx="4" fill="#e8a9bd" stroke="#9c754b" stroke-width="3"/><circle cx="60" cy="55" r="5" fill="#fff5dc"/>',
      flower: '<g stroke="#b87991" stroke-width="3"><ellipse cx="60" cy="22" rx="12" ry="17" fill="#f6a9c5"/><ellipse cx="60" cy="22" rx="12" ry="17" fill="#f6a9c5" transform="rotate(60 60 38)"/><ellipse cx="60" cy="22" rx="12" ry="17" fill="#f6a9c5" transform="rotate(120 60 38)"/></g><circle cx="60" cy="38" r="9" fill="#f8d779" stroke="#b87991" stroke-width="3"/>',
      hat: '<path d="M25 53q5-33 35-35 30 2 35 35Z" fill="#a9c8e8" stroke="#657eaa" stroke-width="4"/><path d="M17 53q43-13 86 0v12H17Z" fill="#7fa5d4" stroke="#657eaa" stroke-width="4"/><circle cx="60" cy="18" r="8" fill="#f8e3ef" stroke="#657eaa" stroke-width="3"/>',
      star: '<path d="m60 8 13 32 34 2-26 22 9 33-30-18-30 18 9-33-26-22 34-2Z" fill="#f5d16d" stroke="#ad874a" stroke-width="4" stroke-linejoin="round"/>'
    };
    return `<svg viewBox="0 0 120 110" aria-hidden="true">${drawings[id] || ''}</svg>`;
  }

  function savePet() {
    pet.lastSeen = Date.now();
    try { localStorage.setItem(PET_KEY, JSON.stringify(pet)); }
    catch (error) { showToast('Не получилось сохранить прогресс в этом браузере'); }
  }

  function applyOfflineTime() {
    const hours = Math.max(0, (Date.now() - Number(pet.lastSeen || Date.now())) / 3600000);
    const decay = Math.floor(hours / 3);
    if (decay > 0) {
      pet.hunger = Math.max(0, pet.hunger - decay);
      pet.clean = Math.max(0, pet.clean - Math.floor(decay / 2));
      pet.mood = Math.max(0, pet.mood - Math.floor(decay / 2));
    }
  }

  function stageInfo() {
    if (pet.xp >= 300) return { name: 'Взрослый котик', progress: 100 };
    if (pet.xp >= 100) return { name: 'Подросший котёнок', progress: (pet.xp - 100) / 2 };
    return { name: 'Крошечный котёнок', progress: pet.xp };
  }

  function updatePetUI() {
    const stage = stageInfo();
    petStage.textContent = stage.name;
    petXp.textContent = String(pet.xp);
    growthBar.style.width = `${Math.max(0, Math.min(100, stage.progress))}%`;
    [['hunger', pet.hunger], ['clean', pet.clean], ['mood', pet.mood]].forEach(([key, value]) => {
      const safeValue = Math.max(0, Math.min(100, Math.round(value)));
      document.getElementById(`${key}-value`).textContent = `${safeValue}%`;
      document.getElementById(`${key}-bar`).style.width = `${safeValue}%`;
    });
    const outfit = wardrobes.find(item => item.id === pet.outfit);
    outfitNode.innerHTML = outfit && outfit.id !== 'none' ? accessorySvg(outfit.id) : '';
    outfitNode.style.left = `${Number(pet.outfitX ?? 50)}%`;
    outfitNode.style.top = `${Number(pet.outfitY ?? 14)}%`;
    if (roomOutfitNode) {
      roomOutfitNode.innerHTML = outfit && outfit.id !== 'none' ? accessorySvg(outfit.id) : '';
      roomOutfitNode.style.left = `${Number(pet.outfitX ?? 50)}%`;
      roomOutfitNode.style.top = `${Number(pet.outfitY ?? 14)}%`;
    }
    petAvatar.classList.toggle('sleeping', pet.activity === 'sleep');
    petScene.classList.toggle('is-sleeping', pet.activity === 'sleep');
    petScene.classList.toggle('is-playing', pet.activity === 'play');
    petScene.classList.toggle('is-feeding', pet.activity === 'feed');
  }

  // Аксессуар можно перетаскивать прямо по котику в обоих окнах.
  function bindAccessoryDrag(node, owner) {
    if (!node || !owner) return;
    let accessoryDrag = null;
    node.addEventListener('pointerdown', event => {
      if (pet.outfit === 'none' || !node.querySelector('svg')) return;
      const rect = owner.getBoundingClientRect();
      accessoryDrag = { rect, pointerId: event.pointerId };
      event.preventDefault();
      event.stopPropagation();
    });
    window.addEventListener('pointermove', event => {
      if (!accessoryDrag || event.pointerId !== accessoryDrag.pointerId) return;
      const x = Math.max(5, Math.min(95, (event.clientX - accessoryDrag.rect.left) / accessoryDrag.rect.width * 100));
      const y = Math.max(4, Math.min(65, (event.clientY - accessoryDrag.rect.top) / accessoryDrag.rect.height * 100));
      pet.outfitX = +x.toFixed(1);
      pet.outfitY = +y.toFixed(1);
      outfitNode.style.left = `${pet.outfitX}%`;
      outfitNode.style.top = `${pet.outfitY}%`;
      if (roomOutfitNode) {
        roomOutfitNode.style.left = `${pet.outfitX}%`;
        roomOutfitNode.style.top = `${pet.outfitY}%`;
      }
    });
    const finishDrag = event => {
      if (!accessoryDrag || (event && event.pointerId !== accessoryDrag.pointerId)) return;
      accessoryDrag = null;
      savePet();
    };
    window.addEventListener('pointerup', finishDrag);
    window.addEventListener('pointercancel', finishDrag);
  }
  bindAccessoryDrag(outfitNode, petAvatar);
  bindAccessoryDrag(roomOutfitNode, roomCat);

  function addExperience(amount) {
    const before = stageInfo().name;
    pet.xp = Math.min(300, pet.xp + amount);
    if (stageInfo().name !== before) petFeedback.textContent = `Пупок подрос! Теперь он — ${stageInfo().name.toLowerCase()} ♡`;
  }

  function setActionScene(action) {
    window.clearTimeout(actionTimer);
    petScene.classList.remove('bath-soapy', 'bath-rinsing', 'towel-mode', 'is-feeding', 'is-playing', 'is-sleeping');
    petAvatar.classList.remove('bathing', 'sleeping', 'playing', 'eating');
    bathEffects.replaceChildren();
    pet.activity = action;
    if (action === 'feed') {
      petAvatar.classList.add('eating');
      const food = document.createElement('div'); food.className = 'scene-food'; food.textContent = '🍓'; bathEffects.appendChild(food);
      const crumbs = document.createElement('div'); crumbs.className = 'scene-crumbs'; crumbs.textContent = '✦　•　✦'; bathEffects.appendChild(crumbs);
      petFeedback.textContent = 'Пупок уплетает вкусняшку: ням-ням! 🍓';
    } else if (action === 'play') {
      petAvatar.classList.add('playing');
      const yarn = document.createElement('div'); yarn.className = 'scene-yarn'; yarn.textContent = '🧶'; bathEffects.appendChild(yarn);
      petFeedback.textContent = 'Пупок гоняется за клубочком!';
    } else if (action === 'sleep') {
      const bed = document.createElement('div'); bed.className = 'scene-bed';
      bed.innerHTML = '<span class="bed-pillow"></span><span class="bed-blanket"></span><span class="bed-moon">☾</span>';
      bathEffects.appendChild(bed);
      const zzz = document.createElement('div'); zzz.className = 'scene-zzz'; zzz.textContent = 'Z z z'; bathEffects.appendChild(zzz);
      petFeedback.textContent = 'Пупок свернулся на кроватке и сладко спит. Тсс…';
    }
    updatePetUI(); savePet();
    const duration = action === 'sleep' ? 7000 : action === 'play' ? 4500 : action === 'feed' ? 3600 : 0;
    if (duration) {
      actionTimer = window.setTimeout(() => finishPetAction(action), duration);
    }
  }

  function finishPetAction(expectedAction) {
    if (expectedAction && pet.activity !== expectedAction) return;
    window.clearTimeout(actionTimer);
    pet.activity = 'idle';
    petScene.classList.remove('bath-soapy', 'bath-rinsing', 'towel-mode', 'is-feeding', 'is-playing', 'is-sleeping');
    petAvatar.classList.remove('bathing', 'sleeping', 'playing', 'eating');
    bathEffects.replaceChildren();
    updatePetUI();
    savePet();
  }

  function renderPetPanel() {
    choiceGrid.replaceChildren(); petActions.replaceChildren();
    if (currentPetTab === 'wardrobe') {
      petTitle.textContent = 'Гардероб Пупка ♡';
      petDescription.textContent = 'Выбирай украшение, а потом перетаскивай его прямо на котика.';
      wardrobes.forEach(item => {
        const button = document.createElement('button'); button.type = 'button';
        button.className = `pet-choice${pet.outfit === item.id ? ' active' : ''}`;
        button.innerHTML = `<span>${item.icon}</span><small>${item.name}</small>`;
        button.addEventListener('click', () => {
          pet.outfit = item.id; pet.outfitX = 50; pet.outfitY = 14;
          addExperience(2); petFeedback.textContent = item.id === 'none' ? 'Пупок решил пока быть без украшений ♡' : `Пупку очень идёт: ${item.name.toLowerCase()}!`;
          updatePetUI(); savePet(); renderPetPanel();
        });
        choiceGrid.appendChild(button);
      });
    } else if (currentPetTab === 'bath') {
      petTitle.textContent = 'Ванная Пупка 🫧';
      petDescription.textContent = 'Сначала пена, потом душ и мягкое полотенце.';
      [['🧴','Намылить'],['🚿','Смыть пену'],['🧺','Вытереть']].forEach(([icon,label], index) => {
        const button = document.createElement('button'); button.type = 'button'; button.className = 'pet-choice';
        button.innerHTML = `<span>${icon}</span><small>${label}</small>`;
        button.addEventListener('click', () => {
          window.clearTimeout(actionTimer); pet.activity = 'bath'; petAvatar.classList.add('bathing');
          petScene.classList.remove('bath-soapy','bath-rinsing','towel-mode'); bathEffects.replaceChildren();
          if (index === 0) {
            petScene.classList.add('bath-soapy');
            const foam = document.createElement('div'); foam.className = 'bath-foam'; bathEffects.appendChild(foam);
            for (let n=0;n<18;n++) { const bubble=document.createElement('i'); bubble.className='bath-bubble'; const size=12+Math.random()*25; bubble.style.width=`${size}px`; bubble.style.height=`${size}px`; bubble.style.left=`${5+Math.random()*90}%`; bubble.style.top=`${25+Math.random()*58}%`; bubble.style.animationDelay=`${Math.random()*1.2}s`; bathEffects.appendChild(bubble); }
            pet.clean = Math.min(100, pet.clean + 8); pet.mood = Math.max(0, pet.mood - 1);
            petFeedback.textContent = 'Пупок весь в мягкой пене! 🫧';
          } else if (index === 1) {
            petScene.classList.add('bath-rinsing');
            for (let n=0;n<8;n++) { const drop=document.createElement('i'); drop.className='bath-drop'; drop.textContent='💧'; drop.style.left=`${12+n*10}%`; drop.style.animationDelay=`${n*.12}s`; bathEffects.appendChild(drop); }
            pet.clean = Math.min(100, pet.clean + 35); pet.mood = Math.min(100, pet.mood + 3);
            petFeedback.textContent = 'Душ смывает пену, капельки блестят! 💦';
          } else {
            petScene.classList.add('towel-mode');
            const towel=document.createElement('div'); towel.className='scene-towel'; towel.textContent=''; bathEffects.appendChild(towel);
            pet.clean = 100; pet.mood = Math.min(100, pet.mood + 10); addExperience(8);
            petFeedback.textContent = 'Пупок укутан в пушистое полотенце. Чистенький! ♡';
          }
          updatePetUI(); savePet();
          actionTimer = window.setTimeout(() => finishPetAction('bath'), 4200);
        });
        choiceGrid.appendChild(button);
      });
    } else {
      petTitle.textContent = 'Забота о Пупке ♡';
      petDescription.textContent = 'Корми его, играй с ним и укладывай отдыхать.';
      const actions = [
        ['🍓','Покормить', () => { pet.hunger=Math.min(100,pet.hunger+25); pet.mood=Math.min(100,pet.mood+5); addExperience(7); setActionScene('feed'); }],
        ['🧶','Поиграть', () => { pet.mood=Math.min(100,pet.mood+22); pet.hunger=Math.max(0,pet.hunger-5); addExperience(10); setActionScene('play'); }],
        ['💤','Уложить спать', () => { pet.mood=Math.min(100,pet.mood+18); pet.hunger=Math.max(0,pet.hunger-2); addExperience(5); setActionScene('sleep'); }]
      ];
      actions.forEach(([icon,label,action]) => {
        const button=document.createElement('button'); button.type='button'; button.className='pet-choice'; button.innerHTML=`<span>${icon}</span><small>${label}</small>`;
        button.addEventListener('click',()=>{ action(); updatePetUI(); savePet(); }); choiceGrid.appendChild(button);
      });
    }
  }

  petTabs.addEventListener('click', event => {
    const button = event.target.closest('.pet-tab'); if (!button) return;
    currentPetTab = button.dataset.petTab;
    petTabs.querySelectorAll('.pet-tab').forEach(tab => tab.classList.toggle('active', tab === button));
    renderPetPanel();
  });

  function saveRoomLayout() {
    pet.room = [...roomItems.children].map(element => ({ itemId: element.dataset.itemId, left: element.style.left, top: element.style.top, width: element.style.width, height: element.style.height, rotation: element.dataset.rotation || '0' }));
    savePet();
  }

  function restoreRoomLayout() {
    (pet.room || []).forEach(saved => {
      const item = items.find(entry => entry.id === saved.itemId); if (!item) return;
      const element = document.createElement('div'); element.className='room-object'; element.dataset.itemId=item.id; element.setAttribute('role','img'); element.setAttribute('aria-label',item.name); element.innerHTML=makeSvg(item.art);
      element.style.left=saved.left || '50%'; element.style.top=saved.top || '68%'; element.style.width=saved.width || '116px'; element.style.height=saved.height || '108px';
      element.dataset.rotation=saved.rotation || '0'; element.style.rotate=`${element.dataset.rotation}deg`;
      element.addEventListener('pointerdown',startDrag); element.addEventListener('click',event=>{event.stopPropagation();selectObject(element);}); roomItems.appendChild(element);
    });
  }

  room.addEventListener('pointerup', saveRoomLayout);
  room.addEventListener('click', () => window.setTimeout(saveRoomLayout, 0));
  clearButton.addEventListener('click', () => { pet.room=[]; savePet(); });
  document.getElementById('rotate-item').addEventListener('click', saveRoomLayout);
  document.getElementById('smaller-item').addEventListener('click', saveRoomLayout);
  document.getElementById('bigger-item').addEventListener('click', saveRoomLayout);
  document.getElementById('delete-item').addEventListener('click', saveRoomLayout);
  // Временные анимации не должны зависать после обновления страницы.
  // После перезагрузки Пупок возвращается в обычную позу.
  pet.activity = 'idle';
  applyOfflineTime();
  restoreRoomLayout();
  updatePetUI();
  renderPetPanel();
  savePet();

})();
