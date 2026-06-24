const FIXED_ACCENT = '#F5EDB0';

let currentOccasion = occasions[0];
let modalGender = 'women';
let modalPair = null;

// In-memory like store (no persistence). Tracks count per combo key.
const likes = {};
function comboKey(top, bottom){ return top+'__'+bottom; }

function renderOccasions(){
  document.getElementById('occasionRow').innerHTML = occasions.map(o=>`
    <button class="pill${o.key===currentOccasion.key?' active':''}" onclick="selectOccasion('${o.slug}')">${o.key}</button>
  `).join('');
}

function selectOccasion(slug){
  const found = occasions.find(o=>o.slug===slug);
  if(!found) return;
  currentOccasion = found;
  window.location.hash = currentOccasion.slug;
  renderOccasions();
  renderContent();
}

function renderContent(){
  const wrap = document.getElementById('contentGrid');
  const allCombos = data[currentOccasion.key] || [];
  wrap.innerHTML = allCombos.map(([topName,topHex,bottomName,bottomHex])=>{
    const key = comboKey(topName, bottomName);
    const liked = likes[key] ? 'liked' : '';
    return `
    <div class="card" onclick="openModal('${topName}','${topHex}','${bottomName}','${bottomHex}')">
      <button class="like-btn ${liked}" onclick="event.stopPropagation();toggleLike('${topName}','${bottomName}',this)" aria-label="Like combo">
        <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
      </button>
      <div class="pair">
        <div class="pair-half" style="background:${topHex};">
          <span class="pair-label">Top</span>
        </div>
        <div class="pair-half" style="background:${bottomHex};">
          <span class="pair-label">Bottom</span>
        </div>
      </div>
      <div class="card-body">
        <div class="color-names">
          <div class="color-name">Top<span>${topName}</span></div>
          <div class="color-name" style="text-align:right;">Bottom<span>${bottomName}</span></div>
        </div>
        <button class="search-btn" onclick="event.stopPropagation();openModal('${topName}','${topHex}','${bottomName}','${bottomHex}')">Shop Look</button>
      </div>
    </div>`;
  }).join('');
}

function toggleLike(topName, bottomName, btn){
  const key = comboKey(topName, bottomName);
  if(likes[key]){
    delete likes[key];
    btn.classList.remove('liked');
  } else {
    likes[key] = true;
    btn.classList.add('liked');
  }
  // Hook for future analytics: send like event here
}

function openModal(topName, topHex, bottomName, bottomHex){
  modalPair = {topName, topHex, bottomName, bottomHex};
  document.getElementById('modalPreview').innerHTML = `
    <div style="flex:1;background:${topHex};"></div>
    <div style="flex:1;background:${bottomHex};"></div>`;
  renderModalItems();
  document.getElementById('modalOverlay').classList.add('open');
}

function setModalGender(g){
  modalGender = g;
  document.getElementById('gWomen').classList.toggle('active', g==='women');
  document.getElementById('gMen').classList.toggle('active', g==='men');
}

function renderModalItems(){
  const {topName, topHex, bottomName, bottomHex} = modalPair;
  document.getElementById('modalItems').innerHTML = `
    <button class="modal-item-btn" onclick="searchItem('${topName}','top', this)">
      <div class="modal-swatch" style="background:${topHex};"></div>
      ${topName} Top
    </button>
    <button class="modal-item-btn" onclick="searchItem('${bottomName}','bottom', this)">
      <div class="modal-swatch" style="background:${bottomHex};"></div>
      ${bottomName} Bottoms
    </button>`;
}

function searchItem(colorName, type, btn){
  showToast("Let's build the look...");
  if(btn){btn.style.opacity='0.6'; btn.style.pointerEvents='none';}
  const q = type==='top'
    ? `${colorName} top for ${modalGender}`
    : `${colorName} bottoms for ${modalGender}`;
  setTimeout(()=>{
    window.open('https://www.google.com/search?q='+encodeURIComponent(q),'_blank');
    if(btn){btn.style.opacity='1'; btn.style.pointerEvents='auto';}
    hideToast();
  }, 1000);
}

function showToast(msg){
  const t = document.getElementById('toast');
  document.getElementById('toastText').textContent = msg;
  if(!t.querySelector('.spinner')){
    const sp = document.createElement('span');
    sp.className = 'spinner';
    t.insertBefore(sp, t.firstChild);
  }
  t.classList.add('show');
}

function hideToast(){
  document.getElementById('toast').classList.remove('show');
}

function closeModal(){
  document.getElementById('modalOverlay').classList.remove('open');
}

function closeWelcome(){
  document.getElementById('welcomeOverlay').classList.remove('open');
}

document.getElementById('modalOverlay').addEventListener('click', e=>{
  if(e.target===document.getElementById('modalOverlay')) closeModal();
});

window.addEventListener('hashchange', ()=>{
  const slug = window.location.hash.replace('#','');
  if(slug) selectOccasion(slug);
});

// Init from URL hash if present
const initSlug = window.location.hash.replace('#','');
if(initSlug){
  const found = occasions.find(o=>o.slug===initSlug);
  if(found) currentOccasion = found;
}

// Welcome popup every visit (no localStorage check)
document.getElementById('welcomeOverlay').classList.add('open');

renderOccasions();
renderContent();
window.location.hash = currentOccasion.slug;
