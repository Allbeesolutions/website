const TEMPLATES=[{"id": "AB-WED-001", "name": "Royal Mandap", "cat": "Wedding", "event": "Wedding", "tags": ["Royal", "Traditional"], "pkgs": ["Basic", "Premium", "Elite"], "theme": "gold", "icon": "spark", "demo": "hindu-wedding", "badge": "featured", "img": "/demo-shots/AB-WED-001.jpg", "o": 1}, {"id": "AB-WED-002", "variant": "floral", "name": "Floral Symphony", "cat": "Wedding", "event": "Wedding", "tags": ["Floral", "Modern"], "pkgs": ["Premium", "Elite"], "theme": "rose", "icon": "spark", "demo": "hindu-wedding", "badge": "popular", "img": "/demo-shots/AB-WED-002.jpg", "o": 2}, {"id": "AB-WED-003", "variant": "golden", "name": "Golden Vows", "cat": "Wedding", "event": "Wedding", "tags": ["Elegant", "Golden"], "pkgs": ["Elite"], "theme": "deep", "icon": "spark", "demo": "christian-wedding", "badge": "new", "img": "/demo-shots/AB-WED-003.jpg", "o": 3}, {"id": "AB-WED-004", "name": "Classic Elegance", "cat": "Wedding", "event": "Wedding", "tags": ["Pastel", "Traditional"], "pkgs": ["Basic", "Premium", "Elite"], "theme": "gold", "icon": "spark", "demo": "christian-wedding", "badge": "new", "img": "/demo-shots/AB-WED-004.jpg", "o": 4}, {"id": "AB-WED-005", "name": "Story Timeline", "cat": "Wedding", "event": "Wedding", "tags": ["Luxury", "Modern"], "pkgs": ["Premium", "Elite"], "theme": "rose", "icon": "spark", "demo": "wedding-timeline", "badge": "new", "img": "/demo-shots/AB-WED-005.jpg", "o": 5}, {"id": "AB-WED-006", "name": "The Editorial", "cat": "Wedding", "event": "Wedding", "tags": ["Editorial", "Modern"], "pkgs": ["Elite"], "theme": "deep", "icon": "spark", "demo": "wedding-magazine", "badge": "new", "img": "/demo-shots/AB-WED-006.jpg", "o": 6}, {"id": "AB-WED-007", "name": "Cinema Trailer", "cat": "Wedding", "event": "Wedding", "tags": ["Cinematic", "Bold"], "pkgs": ["Basic", "Premium", "Elite"], "theme": "deep", "icon": "spark", "demo": "cinema-trailer", "badge": "popular", "img": "/demo-shots/AB-WED-007.jpg", "o": 7}, {"id": "AB-WED-008", "name": "Netflix Premiere", "cat": "Wedding", "event": "Wedding", "tags": ["Cinematic", "Modern"], "pkgs": ["Premium", "Elite"], "theme": "deep", "icon": "spark", "demo": "netflix-premiere", "badge": "new", "img": "/demo-shots/AB-WED-008.jpg", "o": 8}, {"id": "AB-WED-009", "name": "Passport Journey", "cat": "Wedding", "event": "Wedding", "tags": ["Travel", "Modern"], "pkgs": ["Elite"], "theme": "teal", "icon": "spark", "demo": "passport-journey", "badge": "new", "img": "/demo-shots/AB-WED-009.jpg", "o": 9}, {"id": "AB-WED-010", "name": "Newspaper Edition", "cat": "Wedding", "event": "Wedding", "tags": ["Editorial", "Bold"], "pkgs": ["Basic", "Premium", "Elite"], "theme": "deep", "icon": "spark", "demo": "newspaper-special", "badge": "new", "img": "/demo-shots/AB-WED-010.jpg", "o": 10}, {"id": "AB-NIK-001", "name": "Noor Nikah", "cat": "Nikah", "event": "Nikah", "tags": ["Islamic", "Traditional"], "pkgs": ["Basic", "Premium", "Elite"], "theme": "green", "icon": "leaf", "demo": "muslim-wedding", "badge": "featured", "img": "/demo-shots/AB-NIK-001.jpg", "o": 11}, {"id": "AB-NIK-002", "variant": "crescent", "name": "Crescent Elegance", "cat": "Nikah", "event": "Nikah", "tags": ["Golden", "Royal"], "pkgs": ["Premium", "Elite"], "theme": "gold", "icon": "leaf", "demo": "muslim-wedding", "badge": "popular", "img": "/demo-shots/AB-NIK-002.jpg", "o": 12}, {"id": "AB-NIK-003", "variant": "walima", "name": "Golden Walima", "cat": "Nikah", "event": "Nikah", "tags": ["Elegant", "Emerald"], "pkgs": ["Elite"], "theme": "green", "icon": "leaf", "demo": "muslim-wedding", "badge": "new", "img": "/demo-shots/AB-NIK-003.jpg", "o": 13}, {"id": "AB-NIK-004", "variant": "bismillah", "name": "Bismillah Bliss", "cat": "Nikah", "event": "Nikah", "tags": ["Minimal", "Traditional"], "pkgs": ["Basic", "Premium", "Elite"], "theme": "gold", "icon": "leaf", "demo": "muslim-wedding", "badge": "new", "img": "/demo-shots/AB-NIK-004.jpg", "o": 14}, {"id": "AB-NIK-005", "name": "Ottoman Empire", "cat": "Nikah", "event": "Nikah", "tags": ["Heritage", "Royal"], "pkgs": ["Premium", "Elite"], "theme": "green", "icon": "leaf", "demo": "nikah-ottoman", "badge": "popular", "img": "/demo-shots/AB-NIK-005.jpg", "o": 15}, {"id": "AB-NIK-006", "name": "Makkah Night", "cat": "Nikah", "event": "Nikah", "tags": ["Spiritual", "Minimal"], "pkgs": ["Premium", "Elite"], "theme": "deep", "icon": "leaf", "demo": "nikah-makkah-night", "badge": "new", "img": "/demo-shots/AB-NIK-006.jpg", "o": 16}, {"id": "AB-NIK-007", "name": "Islamic Geometry", "cat": "Nikah", "event": "Nikah", "tags": ["Geometric", "Modern"], "pkgs": ["Basic", "Premium", "Elite"], "theme": "teal", "icon": "leaf", "demo": "nikah-geometry", "badge": "new", "img": "/demo-shots/AB-NIK-007.jpg", "o": 17}, {"id": "AB-NIK-008", "name": "Noor", "cat": "Nikah", "event": "Nikah", "tags": ["Minimal", "Elegant"], "pkgs": ["Premium", "Elite"], "theme": "gold", "icon": "leaf", "demo": "nikah-noor", "badge": "new", "img": "/demo-shots/AB-NIK-008.jpg", "o": 18}, {"id": "AB-NIK-009", "name": "Arabic Calligraphy", "cat": "Nikah", "event": "Nikah", "tags": ["Editorial", "Heritage"], "pkgs": ["Elite"], "theme": "gold", "icon": "leaf", "demo": "nikah-calligraphy", "badge": "popular", "img": "/demo-shots/AB-NIK-009.jpg", "o": 19}, {"id": "AB-NIK-010", "name": "Royal Scroll", "cat": "Nikah", "event": "Nikah", "tags": ["Fantasy", "Royal"], "pkgs": ["Basic", "Premium", "Elite"], "theme": "gold", "icon": "leaf", "demo": "royal-scroll", "badge": "popular", "img": "/demo-shots/AB-NIK-010.jpg", "o": 20}, {"id": "AB-BIR-001", "variant": "confetti", "name": "Confetti Pop", "cat": "Birthday", "event": "Birthday", "tags": ["Fun", "Milestone"], "pkgs": ["Basic", "Premium", "Elite"], "theme": "rose", "icon": "award", "demo": "birthday", "badge": "featured", "img": "/demo-shots/AB-BIR-001.jpg", "o": 21}, {"id": "AB-BIR-002", "variant": "gold", "name": "Golden Year", "cat": "Birthday", "event": "Birthday", "tags": ["Colourful", "Neon"], "pkgs": ["Premium", "Elite"], "theme": "gold", "icon": "award", "demo": "birthday", "badge": "popular", "img": "/demo-shots/AB-BIR-002.jpg", "o": 22}, {"id": "AB-BIR-003", "variant": "kids", "name": "Little Star", "cat": "Birthday", "event": "Birthday", "tags": ["Kids", "Pastel"], "pkgs": ["Elite"], "theme": "rose", "icon": "award", "demo": "birthday", "badge": "new", "img": "/demo-shots/AB-BIR-003.jpg", "o": 23}, {"id": "AB-BIR-004", "name": "Neon Nights", "cat": "Birthday", "event": "Birthday", "tags": ["Milestone", "Modern"], "pkgs": ["Basic", "Premium", "Elite"], "theme": "gold", "icon": "award", "demo": "birthday", "badge": "new", "img": "/demo-shots/AB-BIR-004.jpg", "o": 24}, {"id": "AB-BIR-005", "name": "VIP Access", "cat": "Birthday", "event": "Birthday", "tags": ["Luxury", "Milestone"], "pkgs": ["Premium", "Elite"], "theme": "gold", "icon": "award", "demo": "birthday-vip", "badge": "new", "img": "/demo-shots/AB-BIR-005.jpg", "o": 25}, {"id": "AB-BIR-006", "name": "Museum Exhibit", "cat": "Birthday", "event": "Birthday", "tags": ["Nostalgic", "Heritage"], "pkgs": ["Elite"], "theme": "gold", "icon": "award", "demo": "museum-exhibit", "badge": "popular", "img": "/demo-shots/AB-BIR-006.jpg", "o": 26}, {"id": "AB-BIR-007", "name": "Album Launch", "cat": "Birthday", "event": "Birthday", "tags": ["Bold", "Vibrant"], "pkgs": ["Basic", "Premium", "Elite"], "theme": "rose", "icon": "award", "demo": "album-launch", "badge": "popular", "img": "/demo-shots/AB-BIR-007.jpg", "o": 27}, {"id": "AB-BIR-008", "name": "Space Journey", "cat": "Birthday", "event": "Birthday", "tags": ["Kids", "Modern"], "pkgs": ["Premium", "Elite"], "theme": "deep", "icon": "award", "demo": "space-journey", "badge": "new", "img": "/demo-shots/AB-BIR-008.jpg", "o": 28}, {"id": "AB-BIR-009", "name": "Royal Birthday", "cat": "Birthday", "event": "Birthday", "tags": ["Colourful", "Royal"], "pkgs": ["Elite"], "theme": "rose", "icon": "award", "demo": "royal-birthday", "badge": "new", "img": "/demo-shots/AB-BIR-009%20royal-birthday.jpg", "o": 29}, {"id": "AB-BIR-010", "name": "Fun Fiesta", "cat": "Birthday", "event": "Birthday", "tags": ["Kids", "Vibrant"], "pkgs": ["Basic", "Premium", "Elite"], "theme": "gold", "icon": "award", "demo": "fun-fiesta", "badge": "new", "img": "/demo-shots/AB-BIR-010%20fun-fiesta.jpg", "o": 30}, {"id": "AB-HOU-001", "name": "The Blueprint", "cat": "Housewarming", "event": "Housewarming", "tags": ["Modern", "Architectural"], "pkgs": ["Basic", "Premium", "Elite"], "theme": "teal", "icon": "building", "demo": "housewarming-blueprint", "badge": "featured", "img": "/demo-shots/AB-HOU-001.jpg", "o": 31}, {"id": "AB-HOU-002", "name": "Time Capsule", "cat": "Housewarming", "event": "Housewarming", "tags": ["Sentimental", "Heritage"], "pkgs": ["Premium", "Elite"], "theme": "green", "icon": "building", "demo": "time-capsule", "badge": "popular", "img": "/demo-shots/AB-HOU-002.jpg", "o": 32}, {"id": "AB-HOU-003", "name": "Sweet Home", "cat": "Housewarming", "event": "Housewarming", "tags": ["Floral", "Traditional"], "pkgs": ["Elite"], "theme": "teal", "icon": "building", "demo": "sweet-home", "badge": "new", "img": "/demo-shots/AB-HOU-003%20sweet-home.jpg", "o": 33}, {"id": "AB-HOU-004", "name": "Blessed Abode", "cat": "Housewarming", "event": "Housewarming", "tags": ["Elegant", "Festive"], "pkgs": ["Basic", "Premium", "Elite"], "theme": "green", "icon": "building", "demo": "blessed-abode", "badge": "new", "img": "/demo-shots/AB-HOU-004%20blessed-abode.jpg", "o": 34}, {"id": "AB-HOU-005", "name": "Housewarming Joy", "cat": "Housewarming", "event": "Housewarming", "tags": ["Auspicious", "Floral"], "pkgs": ["Premium", "Elite"], "theme": "teal", "icon": "building", "demo": "housewarming-joy", "badge": "new", "img": "/demo-shots/AB-HOU-005%20housewarming-joy.jpg", "o": 35}, {"id": "AB-BIZ-001", "name": "Grand Launch", "cat": "Business Launch", "event": "Business Event", "tags": ["Bold", "Corporate"], "pkgs": ["Basic", "Premium", "Elite"], "theme": "deep", "icon": "briefcase", "demo": "business-launch", "badge": "featured", "img": "/demo-shots/AB-BIZ-001.jpg", "o": 36}, {"id": "AB-BIZ-002", "variant": "prestige", "name": "Corporate Prestige", "cat": "Business Launch", "event": "Business Event", "tags": ["Elegant", "Modern"], "pkgs": ["Premium", "Elite"], "theme": "teal", "icon": "briefcase", "demo": "business-launch", "badge": "popular", "img": "/demo-shots/AB-BIZ-002.jpg", "o": 37}, {"id": "AB-BIZ-003", "name": "Grand Opening", "cat": "Business Launch", "event": "Business Event", "tags": ["Festive", "Premium"], "pkgs": ["Elite"], "theme": "deep", "icon": "briefcase", "demo": "business-opening", "badge": "new", "img": "/demo-shots/AB-BIZ-003.jpg", "o": 38}, {"id": "AB-BIZ-004", "name": "Luxury Watch", "cat": "Business Launch", "event": "Business Event", "tags": ["Luxury", "Premium"], "pkgs": ["Basic", "Premium", "Elite"], "theme": "deep", "icon": "briefcase", "demo": "luxury-watch", "badge": "new", "img": "/demo-shots/AB-BIZ-004.jpg", "o": 39}, {"id": "AB-BIZ-005", "name": "Opening Gala", "cat": "Business Launch", "event": "Business Event", "tags": ["Elegant", "Premium"], "pkgs": ["Premium", "Elite"], "theme": "deep", "icon": "briefcase", "demo": "opening-gala", "badge": "new", "img": "/demo-shots/AB-BIZ-005%20opening-gala.jpg", "o": 40}, {"id": "AB-WED-011", "name": "Botanical Letterpress", "cat": "Wedding", "event": "Wedding", "tags": ["Botanical", "Editorial"], "pkgs": ["Basic", "Premium", "Elite"], "theme": "rose", "icon": "spark", "demo": "botanical-letterpress", "badge": "new", "img": "/demo-shots/AB-WED-011.jpg", "o": 41}, {"id": "AB-NIK-011", "name": "Emerald Crescent", "cat": "Nikah", "event": "Nikah", "tags": ["Islamic", "Modern"], "pkgs": ["Basic", "Premium", "Elite"], "theme": "green", "icon": "leaf", "demo": "emerald-crescent", "badge": "new", "img": "/demo-shots/AB-NIK-011.jpg", "o": 42}, {"id": "AB-BIR-011", "name": "Midnight Celebration", "cat": "Birthday", "event": "Birthday", "tags": ["Luxury", "Modern"], "pkgs": ["Premium", "Elite"], "theme": "deep", "icon": "award", "demo": "midnight-celebration", "badge": "new", "img": "/demo-shots/AB-BIR-011.jpg", "o": 43}, {"id":"AB-WED-012","name":"Sakeenah Luxe","cat":"Wedding","event":"Wedding","tags":["Islamic-inspired","Luxury"],"pkgs":["Premium","Elite"],"theme":"green","icon":"spark","demo":"sakeenah-luxe","badge":"new","img":"/demo-shots/AB-WED-012.jpg","o":44}, {"id":"AB-WED-013","name":"Modern Vows","cat":"Wedding","event":"Wedding","tags":["Minimal","Editorial"],"pkgs":["Basic","Premium","Elite"],"theme":"deep","icon":"spark","demo":"modern-vows","badge":"new","img":"/demo-shots/AB-WED-013.jpg","o":45}, {"id":"AB-WED-014","name":"Weddingly Story","cat":"Wedding","event":"Wedding","tags":["Story","Modern"],"pkgs":["Premium","Elite"],"theme":"rose","icon":"spark","demo":"weddingly-story","badge":"new","img":"/demo-shots/AB-WED-014.jpg","o":46}, {"id":"AB-NIK-012","name":"Noor Garden","cat":"Nikah","event":"Nikah","tags":["Botanical","Islamic"],"pkgs":["Basic","Premium","Elite"],"theme":"green","icon":"leaf","demo":"noor-garden","badge":"new","img":"/demo-shots/AB-NIK-012.jpg","o":47}, {"id":"AB-WED-015","name":"Celebration Gallery","cat":"Wedding","event":"Wedding","tags":["Gallery","Cinematic"],"pkgs":["Premium","Elite"],"theme":"deep","icon":"spark","demo":"celebration-gallery","badge":"new","img":"/demo-shots/AB-WED-015.jpg","o":48}];
const STYLE_TAGS=["Architectural", "Auspicious", "Bold", "Cinematic", "Colourful", "Corporate", "Editorial", "Elegant", "Emerald", "Fantasy", "Festive", "Floral", "Fun", "Geometric", "Golden", "Heritage", "Islamic", "Ivory", "Kids", "Luxury", "Majestic", "Milestone", "Minimal", "Modern", "Neon", "Nostalgic", "Ornate", "Pastel", "Premium", "Regal", "Royal", "Sentimental", "Spiritual", "Traditional", "Travel", "Vibrant"];
(function(){
  var grid=document.getElementById('catGrid'); if(!grid) return;
  /* ── Premium merchandising (Elite / bestseller / social proof) ── */
  var ELITE=new Set(['AB-NIK-006','AB-NIK-005','AB-WED-009','AB-WED-007','AB-WED-008','AB-BIZ-004','AB-NIK-010','AB-WED-006','AB-WED-001']);

  var isElite=t=>ELITE.has(t.id);
  var popLine=t=>t.badge==='popular'?'<div class="pop-line trend">Editor pick</div>':'';
  // Catalogue merchandising rules are in /assets/csp-catalog.css.
  var CATEGORIES=[...new Set(TEMPLATES.map(t=>t.cat))];
  document.getElementById('catCategory').innerHTML='<option value="">All categories</option>'+CATEGORIES.map(c=>`<option>${c}</option>`).join('');
  document.getElementById('catStyle').innerHTML='<option value="">All styles</option>'+STYLE_TAGS.map(s=>`<option>${s}</option>`).join('');
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
  var known=new Set(TEMPLATES.map(t=>t.id));
  var saved=new Set(), compared=new Set();
  try{
    var stored=JSON.parse(localStorage.getItem('allbee-invitation-favorites-v1')||'[]');
    if(Array.isArray(stored))saved=new Set(stored.filter(x=>known.has(x)));
  }catch(_){}
  function persist(){try{localStorage.setItem('allbee-invitation-favorites-v1',JSON.stringify([...saved]));}catch(_){}}
  function status(msg){document.getElementById('catSelectionStatus').textContent=msg;}
  function updateComparison(){
    var button=document.getElementById('catCompareOpen'), panel=document.getElementById('catComparison');
    button.textContent='Compare ('+compared.size+'/2)';button.disabled=compared.size!==2;
    if(compared.size!==2){panel.hidden=true;panel.replaceChildren();}
    else if(!panel.hidden)renderComparison();
  }
  function renderComparison(){
    var panel=document.getElementById('catComparison');
    var items=TEMPLATES.filter(t=>compared.has(t.id));
    if(items.length!==2)return;
    panel.innerHTML='<h3>Compare your shortlisted designs</h3><div class="cat-comparison-grid">'+items.map(t=>'<article><h4>'+esc(t.name)+'</h4><p><strong>Occasion:</strong> '+esc(t.cat)+'</p><p><strong>Styles:</strong> '+esc(t.tags.join(', '))+'</p><p><strong>Packages:</strong> '+esc(t.pkgs.join(', '))+'</p><a class="btn-secondary" href="/order?event='+encodeURIComponent(t.event)+'&amp;template_id='+encodeURIComponent(t.id)+'">Choose this design</a></article>').join('')+'</div>';
    panel.hidden=false;
  }
  var BADGE_LBL={featured:'Featured',popular:'Editor Pick',new:'New',coming:'Coming Soon'};
  var BADGE_CLS={featured:'tb-featured',popular:'tb-popular',new:'tb-new',coming:'tb-coming'};
  function card(t){
    var demoHref = t.demo ? ('/demo/'+t.demo+(t.variant?('?v='+t.variant):'')) : null;
    var demoBtn = t.demo ? `<a href="${demoHref}" target="_blank" rel="noopener" class="btn-primary">View Demo</a>` : `<span class="btn-disabled">Preview soon</span>`;
    var order='/order?event='+encodeURIComponent(t.event)+'&template_id='+encodeURIComponent(t.id)+'&template_name='+encodeURIComponent(t.name)+(t.demo?'&demo='+encodeURIComponent(t.demo):'')+(t.variant?'&v='+encodeURIComponent(t.variant):'')+'&source='+encodeURIComponent('template:'+t.id);
    var img = t.img ? `<img src="${t.img}" alt="${esc(t.name)} invitation template" loading="lazy" width="680" height="510" class="ab-template-cover">` : '';
    return `<article class="is-card${isElite(t)?' is-elite':''}" data-aos>
      <div class="is-thumb is-theme-${t.theme}">
        ${isElite(t)?'<span class="tpl-elite">&#10022; Elite</span>':''}
        ${t.badge?`<span class="tpl-badge ${BADGE_CLS[t.badge]}">${BADGE_LBL[t.badge]}</span>`:''}
        <span class="tpl-id">${t.id}</span>${img}
        <div class="is-thumb-inner"><svg class="is-thumb-ic" aria-hidden="true"><use href="#i-${t.icon}"/></svg>
          <span class="is-thumb-name">${esc(t.name)}</span><span class="is-thumb-tag">${esc(t.cat)}</span></div>
      </div>
      <div class="is-card-body">
        <span class="is-cat-badge">${esc(t.cat)}</span>
        <h3 class="is-card-name">${esc(t.name)}</h3>
        ${popLine(t)}
        <div class="tpl-tags">${t.tags.map(x=>`<span class="tpl-tag">${esc(x)}</span>`).join('')}</div>
        <div class="tpl-pkgs">Available in: ${t.pkgs.join(' · ')}</div>
        <div class="cat-card-selection"><button type="button" class="cat-choice" data-save-id="${t.id}" aria-pressed="${saved.has(t.id)}">${saved.has(t.id)?'Saved':'Save design'}</button><button type="button" class="cat-choice" data-compare-id="${t.id}" aria-pressed="${compared.has(t.id)}">${compared.has(t.id)?'Selected':'Compare'}</button></div>
        <div class="is-card-actions">${t.img?`<a href="${t.img}" target="_blank" rel="noopener" class="btn-secondary">Preview</a>`:''}${demoBtn}<a href="${order}" class="btn-secondary">Order Now</a></div>
      </div></article>`;
  }
  function apply(){
    var q=document.getElementById('catSearch').value.trim().toLowerCase();
    var cat=document.getElementById('catCategory').value, st=document.getElementById('catStyle').value, pk=document.getElementById('catPkg').value, sort=document.getElementById('catSort').value;
    var rows=TEMPLATES.filter(t=>{
      if(document.getElementById('catSaved').checked&&!saved.has(t.id))return false;
      if(q && !((t.name+' '+t.id+' '+t.cat+' '+t.tags.join(' ')).toLowerCase().includes(q))) return false;
      if(cat && t.cat!==cat) return false;
      if(st && !t.tags.includes(st)) return false;
      if(pk && !t.pkgs.includes(pk)) return false;
      return true;
    });
    var rank={featured:0,popular:1,new:2,'':3,coming:3};
    if(sort==='featured') rows.sort((a,b)=>((isElite(b)?1:0)-(isElite(a)?1:0))||(rank[a.badge]-rank[b.badge])||a.o-b.o);
    else if(sort==='popular') rows.sort((a,b)=>((a.badge==='popular'?0:1)-(b.badge==='popular'?0:1))||a.o-b.o);
    else if(sort==='new') rows.sort((a,b)=>((a.badge==='new'?0:1)-(b.badge==='new'?0:1))||b.o-a.o);
    else if(sort==='name') rows.sort((a,b)=>a.name.localeCompare(b.name));
    document.getElementById('catCount').textContent=rows.length+' of '+TEMPLATES.length+' templates';
    document.getElementById('catEmpty').style.display=rows.length?'none':'block';
    grid.innerHTML=rows.map(card).join('');
    grid.querySelectorAll('[data-aos]').forEach(e=>e.classList.add('aos-in'));
    updateComparison();
  }
  ['catSearch','catCategory','catStyle','catPkg','catSort'].forEach(id=>document.getElementById(id).addEventListener('input',apply));
  document.getElementById('catClear').onclick=function(){['catSearch','catCategory','catStyle','catPkg'].forEach(id=>document.getElementById(id).value='');document.getElementById('catSort').value='featured';apply();};
  document.getElementById('catSaved').addEventListener('change',apply);
  document.getElementById('catCompareOpen').addEventListener('click',()=>{renderComparison();document.getElementById('catComparison').scrollIntoView({block:'nearest'});});
  document.getElementById('catCompareClear').addEventListener('click',()=>{compared.clear();apply();status('Comparison cleared.');});
  grid.addEventListener('click',e=>{
    var btn=e.target.closest('[data-save-id],[data-compare-id]');if(!btn)return;
    var id=btn.dataset.saveId||btn.dataset.compareId;if(!known.has(id))return;
    if(btn.dataset.saveId){
      if(saved.has(id))saved.delete(id);else saved.add(id);persist();
      status(saved.size+' saved design'+(saved.size===1?'':'s')+'.');
      if(document.getElementById('catSaved').checked){apply();document.getElementById('catSaved').focus();return;}
      btn.textContent=saved.has(id)?'Saved':'Save design';btn.setAttribute('aria-pressed',String(saved.has(id)));
    }else{
      if(compared.has(id))compared.delete(id);
      else if(compared.size<2)compared.add(id);
      else {status('Compare up to two designs. Deselect one to add another.');return;}
      btn.textContent=compared.has(id)?'Selected':'Compare';btn.setAttribute('aria-pressed',String(compared.has(id)));
      status(compared.size+' of 2 designs selected for comparison.');updateComparison();
    }
  });
  apply();
  /* ── social proof + urgency above the grid ── */
  var proof=document.createElement('div');proof.className='cat-urgency-wrap';
  proof.innerHTML='<div class="cat-proof"><span class="u"><span class="star">&#9733;</span> Preview before you decide</span><span class="u">Personalised support on WhatsApp</span><span class="u">Custom &amp; mobile-ready layouts</span></div><div class="cat-urgency">&#10022; Share your event details and we will recommend the right invitation package.</div>';
  grid.parentNode.insertBefore(proof,grid);
  /* Display only live, approved customer reviews. Never seed review claims. */
  var rev=document.createElement('div');rev.className='cat-reviews';
  rev.innerHTML='<h3>Customer Reviews</h3><div class="sub">Reviews shown here are published from the AllBee review system after moderation.</div><div class="rev-grid"></div>';
  grid.parentNode.appendChild(rev);
  fetch('/api/reviews').then(function(r){return r.json();}).then(function(d){
    if(d&&d.reviews&&d.reviews.length){var g=rev.querySelector('.rev-grid');
      g.innerHTML=d.reviews.slice(0,8).map(function(r){var n=Math.max(1,Math.min(5,r.rating||5));return '<div class="rev"><div class="stars">'+'&#9733;'.repeat(n)+'</div><p>&ldquo;'+esc(r.review)+'&rdquo;</p><div class="who"><b>'+esc(r.name)+'</b>'+(r.city?' &middot; '+esc(r.city):'')+(r.event_type?' &middot; '+esc(r.event_type):'')+'</div></div>';}).join('');
    } else { rev.style.display='none'; }
  }).catch(function(){rev.style.display='none';});
  // Generic navigation is tracked centrally only after consent; never bypass the allowlist.
  document.querySelectorAll('[data-scroll="categories"]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();var t=document.getElementById('categories');if(t)t.scrollIntoView({behavior:'smooth',block:'start'});});});
})();
