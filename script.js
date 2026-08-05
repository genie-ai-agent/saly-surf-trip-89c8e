// Level -> style class
function levelClass(level) {
  const l = (level || '').toLowerCase();
  if (l.includes('expert')) return 'expert';
  if (l.includes('advanced')) return 'advanced';
  return 'intermediate';
}

// ---------- MAP ----------
const map = L.map('leaflet-map', {
  scrollWheelZoom: false,
  zoomControl: true,
});

L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
  attribution: '© OpenStreetMap contributors © CARTO',
  subdomains: 'abcd',
  maxZoom: 19,
}).addTo(map);

function divIcon(kind) {
  return L.divIcon({
    className: '',
    html: `<div class="spot-marker ${kind}"></div>`,
    iconSize: kind === 'home' ? [28, 28] : [22, 22],
    iconAnchor: kind === 'home' ? [14, 14] : [11, 11],
  });
}

// Home base marker
const homeMarker = L.marker([BEACH_HOUSE.lat, BEACH_HOUSE.lng], { icon: divIcon('home') })
  .addTo(map)
  .bindPopup(
    `<strong>${BEACH_HOUSE.name}</strong>
     <div class="pop-meta">Home base · Saly Portudal</div>
     ${BEACH_HOUSE.blurb}`
  );

const allMarkers = [homeMarker];

SPOTS.forEach(spot => {
  const kind = levelClass(spot.level);
  const m = L.marker([spot.lat, spot.lng], { icon: divIcon(kind) }).addTo(map);
  m.bindPopup(
    `<strong>${spot.name}</strong>
     <div class="pop-meta">${spot.type} · ${spot.level}</div>
     <div><b>${spot.drive_km} km</b> · ${spot.drive_time} from Saly</div>
     <div style="margin-top:6px">${spot.blurb}</div>`
  );
  m.on('click', () => {
    // Highlight matching card
    document.querySelectorAll('.spot-card').forEach(c => c.style.outline = 'none');
    const card = document.getElementById('card-' + spot.id);
    if (card) {
      card.style.outline = '2px solid #e8823a';
      card.style.outlineOffset = '3px';
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => (card.style.outline = 'none'), 2500);
    }
  });
  allMarkers.push(m);
});

// Fit all markers with padding
const group = L.featureGroup(allMarkers);
map.fitBounds(group.getBounds().pad(0.15));

// Enable scroll zoom after first user interaction (better UX on mobile scroll)
map.on('click', () => map.scrollWheelZoom.enable());

// ---------- SPOT CARDS ----------
const grid = document.getElementById('spot-grid');
SPOTS.forEach(spot => {
  const kind = levelClass(spot.level);
  const el = document.createElement('article');
  el.className = 'spot-card';
  el.id = 'card-' + spot.id;
  el.innerHTML = `
    <span class="level-tag ${kind}">${spot.level}</span>
    <h3>${spot.name}</h3>
    <div class="spot-type">${spot.type}</div>
    <div class="distance">
      <div><span class="k">Distance</span><span class="v">${spot.drive_km} km</span></div>
      <div><span class="k">Drive</span><span class="v">${spot.drive_time}</span></div>
    </div>
    <p class="blurb">${spot.blurb}</p>
    <dl>
      <dt>Swell</dt><dd>${spot.best_swell}</dd>
      <dt>Wind</dt><dd>${spot.best_wind}</dd>
      <dt>Tide</dt><dd>${spot.tide}</dd>
      <dt>Hazards</dt><dd>${spot.hazards}</dd>
      <dt>Access</dt><dd>${spot.access}</dd>
    </dl>
  `;
  el.addEventListener('click', () => {
    map.setView([spot.lat, spot.lng], 14, { animate: true });
    const marker = allMarkers.find(m => {
      const ll = m.getLatLng();
      return Math.abs(ll.lat - spot.lat) < 1e-4 && Math.abs(ll.lng - spot.lng) < 1e-4;
    });
    if (marker) marker.openPopup();
    document.getElementById('map').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  grid.appendChild(el);
});

// ---------- SHARE ----------
const shareBtn = document.getElementById('share-btn');
shareBtn.addEventListener('click', async () => {
  const shareData = {
    title: 'Saly Surf Trip',
    text: 'Creator + surf trip out of our beach house in Saly, Senegal. Come surf.',
    url: window.location.href,
  };
  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else {
      await navigator.clipboard.writeText(window.location.href);
      toast('Link copied to clipboard');
    }
  } catch (e) {
    // user cancelled or clipboard blocked — ignore
  }
});

function toast(msg) {
  let t = document.querySelector('.toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  requestAnimationFrame(() => t.classList.add('show'));
  setTimeout(() => t.classList.remove('show'), 2200);
}
