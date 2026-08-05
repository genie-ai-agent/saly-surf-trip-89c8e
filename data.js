// Saly, Senegal is on the Petite Côte — the beach itself is mellow sand.
// For truly advanced surfing you drive north to the Almadies peninsula near Dakar.
// Distances below are approximate driving distance from Saly Portudal by the coastal / N1 route.

const BEACH_HOUSE = {
  name: 'The Beach House',
  role: 'home base',
  lat: 14.4429,
  lng: -17.0064,
  blurb: 'Saly Portudal. Home base for the crew. Pool, wifi, board storage, walk to the beach.'
};

const SPOTS = [
  {
    id: 'ngor-right',
    name: 'Ngor Right',
    lat: 14.7551,
    lng: -17.5127,
    type: 'Right point / reef',
    level: 'Advanced',
    drive_km: 92,
    drive_time: '1h 45m',
    best_swell: 'NW / N groundswell, 1.5–3m',
    best_wind: 'E / ESE offshore',
    tide: 'Mid to high',
    hazards: 'Sea urchins, sharp reef, rock inside section',
    access: 'Short pirogue from Ngor village beach (~1000 CFA)',
    blurb: 'The one from Endless Summer. Long, fast, walling right off the island — 100–200m rides on a good day. The wave that made Senegal famous.'
  },
  {
    id: 'ouakam',
    name: 'Ouakam',
    lat: 14.7256,
    lng: -17.5008,
    type: 'Reef break, A-frame',
    level: 'Expert only',
    drive_km: 88,
    drive_time: '1h 40m',
    best_swell: 'W / NW, 1.5–4m',
    best_wind: 'E offshore',
    tide: 'Mid tide',
    hazards: 'Shallow reef, heavy takeoff, currents',
    access: 'Park below the Mosquée de la Divinité, paddle out from the beach',
    blurb: 'Heavy, hollow reef break under the cliffs by the mosque. Serious wave. Not for the faint — this is the one for the crew that wants to be tested.'
  },
  {
    id: 'club-med',
    name: 'Club Med',
    lat: 14.7418,
    lng: -17.5211,
    type: 'Right reef',
    level: 'Advanced',
    drive_km: 91,
    drive_time: '1h 45m',
    best_swell: 'NW, 1–3m',
    best_wind: 'NE / E offshore',
    tide: 'Mid to high',
    hazards: 'Rocks on takeoff, shifty peak',
    access: 'Walk in front of the old Club Med / Calao area',
    blurb: 'Punchy right with real power and the occasional barrel. Shifty takeoff — sit deep and commit. Works alongside Vivier and Secret on the same stretch.'
  },
  {
    id: 'vivier',
    name: 'Vivier',
    lat: 14.7405,
    lng: -17.5230,
    type: 'Reef, left + right',
    level: 'Advanced',
    drive_km: 91,
    drive_time: '1h 45m',
    best_swell: 'NW, 1–2.5m',
    best_wind: 'E offshore',
    tide: 'Low to mid',
    hazards: 'Very shallow, urchins, short window',
    access: 'Almadies point, park at the point and walk down',
    blurb: 'Short but perfect. Fast right for turns, hollow left. Doesn\'t hold a crowd — early morning, low tide, no wind, no people. Get lucky.'
  },
  {
    id: 'secret',
    name: 'Secret',
    lat: 14.7413,
    lng: -17.5254,
    type: 'Reef, both ways',
    level: 'Advanced',
    drive_km: 91,
    drive_time: '1h 45m',
    best_swell: 'SW / W, 1–3m',
    best_wind: 'ENE offshore',
    tide: 'All tides',
    hazards: 'Rocks, coral patches',
    access: 'Right next to Vivier — walk the point',
    blurb: 'Very consistent Almadies reef. Works year-round. Rarely crowded. The reliable one for the trip when everywhere else is blown out.'
  },
  {
    id: 'ngor-left',
    name: 'Ngor Left',
    lat: 14.7568,
    lng: -17.5144,
    type: 'Left reef, softer',
    level: 'Intermediate — warm-up',
    drive_km: 92,
    drive_time: '1h 45m',
    best_swell: 'NW, 1–2m',
    best_wind: 'E offshore',
    tide: 'Mid to high',
    hazards: 'Reef but forgiving, boat traffic',
    access: 'Pirogue to Ngor Island, opposite side from Right',
    blurb: 'On the crew\'s off day or for the longboarder in the group. Mellow shoulder, easy paddle, still fun. Grab lunch on the island after.'
  },
  {
    id: 'vieux-cap',
    name: 'Vieux Cap / Pointe des Almadies',
    lat: 14.7452,
    lng: -17.5320,
    type: 'Reef, wedgy',
    level: 'Advanced',
    drive_km: 92,
    drive_time: '1h 50m',
    best_swell: 'NW / N, 1.5–3m',
    best_wind: 'E / NE offshore',
    tide: 'Mid',
    hazards: 'Exposed, current, rocks',
    access: 'Westernmost tip of continental Africa — dirt track to the point',
    blurb: 'The westernmost point of mainland Africa. Wedgy peaks, big-day option, worth the drive for the geography alone.'
  },
  {
    id: 'toubab-dialaw',
    name: 'La Gauche de Toubab Dialaw',
    lat: 14.7847,
    lng: -17.2833,
    type: 'Beach / point left',
    level: 'Intermediate to advanced',
    drive_km: 45,
    drive_time: '55m',
    best_swell: 'NW / W, 1–2.5m',
    best_wind: 'E offshore',
    tide: 'Mid',
    hazards: 'Rocks on inside, current on bigger days',
    access: 'Cliff village north of Saly, walk down from Sobo Bade',
    blurb: 'Halfway between Saly and Dakar. Fun left under red cliffs. Cheap detour when Almadies is too far or too crowded.'
  }
];

const DAKAR_AIRPORT = {
  name: 'AIBD Airport (Dakar)',
  lat: 14.6708,
  lng: -17.0731,
  drive_km: 30,
  drive_time: '35m from Saly'
};
