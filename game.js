/* =====================================================================
 *  PokéWalk 3D — Pokémon Walking Simulation (Third Person POV)
 *  Powered by Three.js — Billboard Sprite System
 * ===================================================================== */
'use strict';

// ─── CONSTANTS ──────────────────────────────────────────────────────────────
const WORLD_SIZE = 500;
const GRID_CELLS = 100;
const TILE_SIZE = WORLD_SIZE / GRID_CELLS; // 2m per tile
const PLAYER_SPD = 0.6;
const JUMP_FORCE = 0.45;
const GRAVITY = 0.03;
const MAX_POKEMONS_WORLD = 50;
const ENCOUNTER_DIST = 8;    // meters

// ─── POKEMON DATA ───────────────────────────────────────────────────────────
// ─── POKEMON DATA (GEN 1 - 151) ─────────────────────────────────────────────
const KANTO_NAMES = [
  "Bulbasaur", "Ivysaur", "Venusaur", "Charmander", "Charmeleon", "Charizard", "Squirtle", "Wortortle", "Blastoise", "Caterpie", "Metapod", "Butterfree", "Weedle", "Kakuna", "Beedrill", "Pidgey", "Pidgeotto", "Pidgeot", "Rattata", "Raticate", "Spearow", "Fearow", "Ekans", "Arbok", "Pikachu", "Raichu", "Sandshrew", "Sandslash", "Nidoran♀", "Nidorina", "Nidoqueen", "Nidoran♂", "Nidorino", "Nidoking", "Clefairy", "Clefable", "Vulpix", "Ninetales", "Jigglypuff", "Wigglytuff", "Zubat", "Golbat", "Oddish", "Gloom", "Vileplume", "Paras", "Parasect", "Venonat", "Venomoth", "Diglett", "Dugtrio", "Meowth", "Persian", "Psyduck", "Golduck", "Mankey", "Primeape", "Growlithe", "Arcanine", "Poliwag", "Poliwhirl", "Poliwrath", "Abra", "Kadabra", "Alakazam", "Machop", "Machoke", "Machamp", "Bellsprout", "Weepinbell", "Victreebel", "Tentacool", "Tentacruel", "Geodude", "Graveler", "Golem", "Ponyta", "Rapidash", "Slowpoke", "Slowbro", "Magnemite", "Magneton", "Farfetch'd", "Doduo", "Dodrio", "Seel", "Dewgong", "Grimer", "Muk", "Shellder", "Cloyster", "Gastly", "Haunter", "Gengar", "Onix", "Drowzee", "Hypno", "Krabby", "Kingler", "Voltorb", "Electrode", "Exeggcute", "Exeggutor", "Cubone", "Marowak", "Hitmonlee", "Hitmonchan", "Lickitung", "Koffing", "Weezing", "Rhyhorn", "Rhydon", "Chansey", "Tangela", "Kangaskhan", "Horsea", "Seadra", "Goldeen", "Seaking", "Staryu", "Starmie", "Mr. Mime", "Scyther", "Jynx", "Electabuzz", "Magmar", "Pinsir", "Tauros", "Magikarp", "Gyarados", "Lapras", "Ditto", "Eevee", "Vaporeon", "Jolteon", "Flareon", "Porygon", "Omanyte", "Omastar", "Kabuto", "Kabutops", "Aerodactyl", "Snorlax", "Articuno", "Zapdos", "Moltres", "Dratini", "Dragonair", "Dragonite", "Mewtwo", "Mew"
];

const TYPES_MAP = {
  1: "🌿 Grass", 4: "🔥 Fire", 7: "💧 Water", 10: "🐛 Bug", 16: "🐦 Flying", 19: "🐭 Normal", 23: "🐍 Poison", 25: "⚡ Electric", 27: "🏜️ Ground", 35: "✨ Fairy", 41: "🦇 Poison", 50: "👨‍🌾 Ground", 52: "😺 Normal", 54: "🦆 Water", 63: "🔮 Psychic", 66: "👊 Fighting", 74: "🪨 Rock", 92: "👻 Ghost", 129: "🐟 Water", 131: "❄️ Ice", 133: "🌟 Normal", 143: "😴 Normal", 144: "❄️ Ice", 145: "⚡ Electric", 146: "🔥 Fire", 147: "🐉 Dragon", 150: "🧠 Psychic"
};

// Accurate body colors per Pokémon ID (based on official artwork)
const BODY_COLORS = {
  1: '#64a868', 2: '#64a868', 3: '#64a868', 4: '#f08830', 5: '#e05030', 6: '#e07030',
  7: '#68b8d0', 8: '#68a8c8', 9: '#68a0c0', 10: '#78c850', 11: '#78c850', 12: '#e0d8e8',
  13: '#a07840', 14: '#a07840', 15: '#e8d030', 16: '#a08050', 17: '#a08050', 18: '#c09060',
  19: '#a040a0', 20: '#c0a050', 21: '#c06848', 22: '#c06848',
  23: '#a040a0', 24: '#a040a0', 25: '#f8d030', 26: '#f0a030',
  27: '#c0b070', 28: '#c0b070', 29: '#a8d0d8', 30: '#a8d0d8', 31: '#a8c8d0',
  32: '#c070a8', 33: '#c070a8', 34: '#c070a8', 35: '#f0a0b0', 36: '#f0a0b0',
  37: '#c06838', 38: '#f0d0a0', 39: '#f8b0c8', 40: '#f8b0c8',
  41: '#7070c8', 42: '#7070c8', 43: '#5070b0', 44: '#c04048', 45: '#e04848',
  46: '#e08028', 47: '#e08028', 48: '#a048a0', 49: '#b068b0',
  50: '#c0a070', 51: '#c0a070', 52: '#f0d8a0', 53: '#f0e8b8',
  54: '#f0d050', 55: '#4890d8', 56: '#c0a878', 57: '#c0a878', 58: '#f08030', 59: '#f0a830',
  60: '#6098d0', 61: '#6098d0', 62: '#6098d0', 63: '#c0a048', 64: '#c0a048', 65: '#c0a048',
  66: '#b0b0c8', 67: '#b0b0c8', 68: '#b0b0c8', 69: '#70a830', 70: '#70a830', 71: '#70a830',
  72: '#4088b8', 73: '#4088b8', 74: '#b0a080', 75: '#b0a080', 76: '#b0a080',
  77: '#f0d078', 78: '#f0d078', 79: '#f0a0b0', 80: '#f0a0b0',
  81: '#b0b8c8', 82: '#b0b8c8', 83: '#c0a060', 84: '#c0a060', 85: '#c0a060',
  86: '#d0e0f0', 87: '#e0e8f0', 88: '#8040a0', 89: '#8040a0',
  90: '#a060a0', 91: '#c0c8d8', 92: '#604888', 93: '#604888', 94: '#604888', 95: '#b8b0a0',
  96: '#d0a838', 97: '#d0a838', 98: '#d06838', 99: '#d06838',
  100: '#e0e0e0', 101: '#e0e0e0', 102: '#f0a8b8', 103: '#b8a838',
  104: '#c0a868', 105: '#c0a868', 106: '#c0a068', 107: '#c0a068', 108: '#f0a0b0',
  109: '#a068a0', 110: '#a068a0', 111: '#b0a888', 112: '#b0a888',
  113: '#f0a8b8', 114: '#4878a0', 115: '#c0a068', 116: '#7098c0', 117: '#7098c0',
  118: '#e8a038', 119: '#e8a038', 120: '#c0a060', 121: '#a070c0',
  122: '#f0a0b0', 123: '#88b830', 124: '#c04868', 125: '#f8d030', 126: '#e05030',
  127: '#b0a068', 128: '#c0a068', 129: '#e08830', 130: '#4878b8',
  131: '#7898d0', 132: '#b898d0', 133: '#c8a060', 134: '#7098d0', 135: '#f8d030', 136: '#e05030',
  137: '#e0a8b8', 138: '#6898b8', 139: '#6898b8', 140: '#b0a068', 141: '#b0a068', 142: '#a078c0',
  143: '#304848', 144: '#70a8e0', 145: '#f8d030', 146: '#f08030',
  147: '#7098d0', 148: '#6080c0', 149: '#e0a040', 150: '#c8b0d8', 151: '#f0a8c0'
};

function getPokeColor(id) { return BODY_COLORS[id] || '#a8a878'; }

const POKEMON_DATA = KANTO_NAMES.map((name, index) => {
  const id = index + 1;
  return {
    id: id,
    name: name,
    type: TYPES_MAP[id] || (index < 3 ? "🌿 Grass" : index < 6 ? "🔥 Fire" : index < 9 ? "💧 Water" : "🌳 Normal"),
    color: getPokeColor(id),
    rarity: id > 143 ? 0.04 : 0.05
  };
});

const TILE_TYPES = {
  GRASS: 0, PATH: 1, WATER: 2, TREE: 3, FLOWER: 4, SAND: 5, ROCK: 6
};

// ─── STATE ──────────────────────────────────────────────────────────────────
const state = {
  steps: 0,
  caught: [],
  pokemons: [], // { data, mesh, x, z }
  particles: [],
  worldData: new Uint8Array(GRID_CELLS * GRID_CELLS),
  obstacleMap: new Uint8Array(GRID_CELLS * GRID_CELLS), // 1 = blocked
  activeCatch: null,   // Current Pokémon being caught
  catchProgress: 0,    // 0 to 100
  lastTime: performance.now(),
  trainerGender: 'male'
};

// ─── CAMERA CONTROLS ────────────────────────────────────────────────────────
const cameraState = {
  phi: 1.2,        // vertical angle
  theta: 0,        // horizontal angle
  radius: 25,      // current zoom
  targetRadius: 25, // desired zoom
  isDragging: false,
  lastMouseX: 0,
  lastMouseY: 0,
  is2DMode: false,
};

let orthoCamera;

// ─── INPUT ──────────────────────────────────────────────────────────────────
const keys = {};
const mobileKeys = {};

// ─── THREE.JS CORE ──────────────────────────────────────────────────────────
let scene, camera, renderer, clock;
let floorMesh, playerContainer, playerSprite;
let playerYVel = 0;
let isGrounded = true;
let stamina = 100;         // 0-100
let staminaDepleted = false; // full-depletion lock
const STAMINA_DRAIN = 0.5;      // per frame while sprinting (~30%/sec)
const STAMINA_REGEN = 0.1;     // per frame normal
const STAMINA_REGEN_SLOW = 0.08; // per frame after depletion
const STAMINA_MIN_SPRINT = 5;   // min stamina to begin sprinting
const STAMINA_RECOVERY = 60;    // must reach 60% to exit depletion lock

// ─── ENCOUNTER ──────────────────────────────────────────────────────────────
let currentEncounter = null;
let encounterCooldown = 0;

// ─── INITIALIZATION ──────────────────────────────────────────────────────────
function init3D() {
  console.log("Initializing 3D...");
  if (typeof THREE === 'undefined') {
    alert("Three.js failed to load! Please check your connection.");
    return;
  }

  try {
    scene = new THREE.Scene();
    scene.background = new THREE.Color('#1a3a5c');
    scene.fog = new THREE.FogExp2('#1a3a5c', 0.005);

    const canvas = document.getElementById('game-canvas');
    if (!canvas) throw new Error("Canvas not found!");

    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 5000);

    // Orthographic Camera Initialization
    const aspect = window.innerWidth / window.innerHeight;
    const d = cameraState.radius / 2;
    orthoCamera = new THREE.OrthographicCamera(-d * aspect, d * aspect, d, -d, 0.1, 1000);

    clock = new THREE.Clock();

    // Lights
    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    scene.add(ambient);
    const sun = new THREE.DirectionalLight(0xffffff, 1.0);
    sun.position.set(WORLD_SIZE / 2, WORLD_SIZE, WORLD_SIZE / 2);
    scene.add(sun);

    generateWorldData();
    createFloor();

    // Water Plane
    const waterGeo = new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE);
    const waterMat = new THREE.MeshLambertMaterial({
      color: '#3366aa',
      transparent: true,
      opacity: 0.75
    });
    const water = new THREE.Mesh(waterGeo, waterMat);
    water.rotation.x = -Math.PI / 2;
    water.position.y = 0; // Water surface at Y=0
    scene.add(water);

    createPlayer();
    spawnPokemons();

    // HUD update
    setInterval(updateHUD, 200);
    setInterval(updateMinimap, 500);

    setupEventListeners();

    console.log("3D initialized successfully.");
    requestAnimationFrame(animate);
  } catch (err) {
    console.error("3D init failed:", err);
    alert("Error: " + err.message);
  }
}

function setupEventListeners() {
  window.addEventListener('resize', onWindowResize);

  const canvas = renderer.domElement;

  canvas.addEventListener('mousedown', e => {
    if (e.button !== 0) return; // Only left click
    cameraState.isDragging = true;
    cameraState.lastMouseX = e.clientX;
    cameraState.lastMouseY = e.clientY;
  });

  window.addEventListener('mousemove', e => {
    if (!cameraState.isDragging || cameraState.is2DMode) return;

    const dx = e.clientX - cameraState.lastMouseX;
    const dy = e.clientY - cameraState.lastMouseY;

    // Swipe Right (dx>0) -> Camera orbits Left (theta decreases) -> Look Right!
    // Swipe Down (dy>0) -> Camera orbits Up (phi increases) -> Look Down!
    cameraState.theta -= dx * 0.008;
    cameraState.phi = Math.max(0.1, Math.min(Math.PI / 2 - 0.1, cameraState.phi + dy * 0.008));

    cameraState.lastMouseX = e.clientX;
    cameraState.lastMouseY = e.clientY;
  });

  window.addEventListener('mouseup', () => cameraState.isDragging = false);

  canvas.addEventListener('wheel', e => {
    e.preventDefault();

    const absX = Math.abs(e.deltaX);
    const absY = Math.abs(e.deltaY);

    if (e.ctrlKey || e.metaKey || e.shiftKey) {
      // Zoom with modifier
      cameraState.targetRadius = Math.max(8, Math.min(100, cameraState.targetRadius + e.deltaY * 0.05));
    } else {
      if (cameraState.is2DMode) {
        // Zoom only in 2D mode
        cameraState.targetRadius = Math.max(8, Math.min(100, cameraState.targetRadius + e.deltaY * 0.05));
      } else if (absX > absY) {
        cameraState.theta -= e.deltaX * 0.005;
      } else {
        cameraState.phi = Math.max(0.1, Math.min(Math.PI / 2 - 0.1, cameraState.phi + e.deltaY * 0.005));
      }
    }
  }, { passive: false });

  // Touch support for camera
  const handleTouch = (e) => {
    if (e.touches.length === 1) {
      const touch = e.touches[0];
      if (e.type === 'touchstart') {
        cameraState.isDragging = true;
        cameraState.lastMouseX = touch.clientX;
        cameraState.lastMouseY = touch.clientY;
      } else if (e.type === 'touchmove' && cameraState.isDragging) {
        const dx = touch.clientX - cameraState.lastMouseX;
        const dy = touch.clientY - cameraState.lastMouseY;

        cameraState.theta -= dx * 0.012;
        cameraState.phi = Math.max(0.1, Math.min(Math.PI / 2 - 0.1, cameraState.phi + dy * 0.012));

        cameraState.lastMouseX = touch.clientX;
        cameraState.lastMouseY = touch.clientY;
      }
    }
  };

  canvas.addEventListener('touchstart', handleTouch, { passive: false });
  canvas.addEventListener('touchmove', handleTouch, { passive: false });
  canvas.addEventListener('touchend', () => cameraState.isDragging = false);
}

function onWindowResize() {
  const aspect = window.innerWidth / window.innerHeight;

  camera.aspect = aspect;
  camera.updateProjectionMatrix();

  if (orthoCamera) {
    const d = cameraState.radius / 2;
    orthoCamera.left = -d * aspect;
    orthoCamera.right = d * aspect;
    orthoCamera.top = d;
    orthoCamera.bottom = -d;
    orthoCamera.updateProjectionMatrix();
  }

  renderer.setSize(window.innerWidth, window.innerHeight);
}

// ─── WORLD GENERATION ─────────────────// ─── TERRAIN HELPER ──────────────────────────────────────────────────────────
function getTerrainHeight(x, z) {
  const tx = Math.max(0, Math.min(GRID_CELLS - 1, Math.floor((x + WORLD_SIZE / 2) / TILE_SIZE)));
  const tz = Math.max(0, Math.min(GRID_CELLS - 1, Math.floor((z + WORLD_SIZE / 2) / TILE_SIZE)));

  if (getTile(tx, tz) === TILE_TYPES.WATER) {
    // Dynamic organic depth using noise
    const nx = x * 0.05;
    const nz = z * 0.05;
    let depth = 3.5 + Math.sin(nx) * Math.cos(nz) * 4.5;
    return -Math.max(1.5, Math.min(8.0, depth));
  }

  const nx = x * 0.04;
  const nz = z * 0.04;
  let h = Math.sin(nx) * Math.cos(nz) * 4;
  h += Math.sin(nx * 0.5) * 3;
  h += Math.cos(nz * 0.3) * 2;
  return h;
}

function generateWorldData() {
  state.worldData.fill(TILE_TYPES.GRASS);

  // Sparse Wandering Trails (Random Walk)
  const createWanderingPath = (x1, z1, x2, z2) => {
    let cx = x1;
    let cz = z1;
    const dist = Math.sqrt((x2 - x1) ** 2 + (z2 - z1) ** 2);
    const maxSteps = dist * 2.5;

    for (let s = 0; s < maxSteps; s++) {
      setTile(Math.round(cx), Math.round(cz), TILE_TYPES.PATH);

      // Thin width for sparse look
      const width = 1 + Math.floor(Math.random() * 1.5);
      for (let wx = -width; wx <= width; wx++) {
        for (let wz = -width; wz <= width; wz++) {
          if (Math.abs(wx) + Math.abs(wz) <= width) {
            setTile(Math.round(cx + wx), Math.round(cz + wz), TILE_TYPES.PATH);
          }
        }
      }

      if (Math.abs(cx - x2) < 1 && Math.abs(cz - z2) < 1) break;

      const stepSize = 1.0;
      const dx = (x2 - cx) / (maxSteps - s + 1);
      const dz = (z2 - cz) / (maxSteps - s + 1);
      cx += dx * stepSize + (Math.random() - 0.5) * 1.5;
      cz += dz * stepSize + (Math.random() - 0.5) * 1.5;
    }
  };

  // Only 3 main paths for a sparse feel
  createWanderingPath(0, 50, 99, 50); // W-E
  createWanderingPath(50, 0, 50, 99); // N-S
  createWanderingPath(0, 0, 99, 99); // Diagonal

  // Random Lakes
  for (let i = 0; i < 4; i++) {
    const cx = Math.floor(Math.random() * (GRID_CELLS - 10)) + 5;
    const cz = Math.floor(Math.random() * (GRID_CELLS - 10)) + 5;
    const rBase = 3 + Math.random() * 5;

    // Scan a local area to carve the blob
    for (let x = -15; x <= 15; x++) {
      for (let z = -15; z <= 15; z++) {
        const radius = Math.sqrt(x * x + z * z);
        if (radius === 0) {
          setTile(cx, cz, TILE_TYPES.WATER);
          continue;
        }

        // Use angle to distort the circle into a blob
        const angle = Math.atan2(z, x);
        const rDistort = rBase + Math.sin(angle * 3) * 2 + Math.cos(angle * 5) * 1.5;

        if (radius < rDistort) {
          setTile(cx + x, cz + z, TILE_TYPES.WATER);
        }
      }
    }
  }
}

function setTile(x, z, type) {
  if (x < 0 || z < 0 || x >= GRID_CELLS || z >= GRID_CELLS) return;
  state.worldData[z * GRID_CELLS + x] = type;
}

function getTile(x, z) {
  if (x < 0 || z < 0 || x >= GRID_CELLS || z >= GRID_CELLS) return TILE_TYPES.ROCK;
  return state.worldData[z * GRID_CELLS + x];
}

// ─── VISUALS ─────────────────────────────────────────────────────────────────
function createFloor() {
  const segments = GRID_CELLS; // Match grid for precise vertex height
  const geometry = new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE, segments, segments);
  const posArr = geometry.attributes.position.array;

  for (let i = 0; i < posArr.length; i += 3) {
    const x = posArr[i];
    const z = posArr[i + 1];
    posArr[i + 2] = getTerrainHeight(x, -z);
  }
  geometry.computeVertexNormals();

  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');

  const tilePx = canvas.width / GRID_CELLS;
  for (let z = 0; z < GRID_CELLS; z++) {
    for (let x = 0; x < GRID_CELLS; x++) {
      const type = getTile(x, z);
      let r, g, b;
      if (type === TILE_TYPES.WATER) {
        // Deep color gradient logic
        const tx = x * TILE_SIZE - WORLD_SIZE / 2;
        const tz = z * TILE_SIZE - WORLD_SIZE / 2;
        const depth = Math.abs(getTerrainHeight(tx, tz));

        // Depth factor 0 (shallow) to 1 (deep) with power curve for faster darkening
        let d = Math.max(0, Math.min(1, (depth - 1.5) / 6.5));
        d = Math.pow(d, 0.7); // Intense darkening sets in quicker

        // Interpolate Sand (100, 90, 70) to Intense Dark Blue (2, 5, 12)
        r = Math.floor(100 * (1 - d) + 2 * d);
        g = Math.floor(90 * (1 - d) + 5 * d);
        b = Math.floor(70 * (1 - d) + 12 * d);
      } else if (type === TILE_TYPES.PATH) {
        r = 200; g = 184; b = 154;
      } else {
        if ((x + z) % 2 === 0) { r = 74; g = 140; b = 63; }
        else { r = 61; g = 122; b = 50; }
      }

      // Add grain/noise texture
      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.fillRect(x * tilePx, z * tilePx, tilePx, tilePx);

      if (type === TILE_TYPES.WATER) {
        // Water ripples/sparkles
        ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.15})`;
        ctx.fillRect(x * tilePx + Math.random() * tilePx, z * tilePx + Math.random() * tilePx, 2, 2);
      } else {
        ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.05})`;
        ctx.fillRect(x * tilePx, z * tilePx, tilePx, tilePx);
        ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.03})`;
        ctx.fillRect(x * tilePx, z * tilePx, tilePx, tilePx);
      }
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  const material = new THREE.MeshLambertMaterial({ map: texture });
  floorMesh = new THREE.Mesh(geometry, material);
  floorMesh.rotation.x = -Math.PI / 2;
  scene.add(floorMesh);

  // Add 400 3D trees, rocks, and flowers (Lush Forest)
  for (let i = 0; i < 400; i++) {
    const rx = (Math.random() - 0.5) * WORLD_SIZE;
    const rz = (Math.random() - 0.5) * WORLD_SIZE;
    const tx = Math.floor((rx + WORLD_SIZE / 2) / TILE_SIZE);
    const tz = Math.floor((rz + WORLD_SIZE / 2) / TILE_SIZE);

    if (getTile(tx, tz) === TILE_TYPES.GRASS) {
      const chance = Math.random();
      if (chance < 0.6) {
        add3DTree(rx, rz);
        state.obstacleMap[tz * GRID_CELLS + tx] = 1;
      } else if (chance < 0.8) {
        add3DRock(rx, rz);
        state.obstacleMap[tz * GRID_CELLS + tx] = 1;
      } else {
        add3DFlower(rx, rz);
      }
    }
  }
}

function add3DTree(x, z) {
  const h = getTerrainHeight(x, z);
  if (h < -0.2) return; // Strict underwater check (prevent spawning in lakes)

  const group = new THREE.Group();

  // Random Trunk
  const isPine = Math.random() > 0.5;
  const trunkHeight = isPine ? (6 + Math.random() * 4) : (4 + Math.random() * 3);
  const trunkGeo = new THREE.CylinderGeometry(0.3, 0.6, trunkHeight, 8);
  const trunkMat = new THREE.MeshLambertMaterial({ color: '#5c3d11' });
  const trunk = new THREE.Mesh(trunkGeo, trunkMat);
  trunk.position.y = trunkHeight / 2;
  group.add(trunk);

  const leafColors = ['#2d6e28', '#3a8a34', '#1e4d1a', '#447a3e'];
  const leafMat = new THREE.MeshLambertMaterial({ color: leafColors[Math.floor(Math.random() * leafColors.length)] });

  if (isPine) {
    // Pine Style: Tiered Cones
    for (let i = 0; i < 3; i++) {
      const size = 3 - i * 0.7;
      const coneGeo = new THREE.ConeGeometry(size, 4, 8);
      const cone = new THREE.Mesh(coneGeo, leafMat);
      cone.position.y = trunkHeight * 0.5 + i * 2.5;
      group.add(cone);
    }
  } else {
    // Deciduous Style: Cohesive Bubble Canopy
    const mainSize = 2.5 + Math.random() * 1.5;
    const mainLeafGeo = new THREE.SphereGeometry(mainSize, 8, 8);
    const mainCanopy = new THREE.Mesh(mainLeafGeo, leafMat);
    mainCanopy.position.y = trunkHeight;
    group.add(mainCanopy);

    // 3 Sub-clusters for "puffy" look
    for (let i = 0; i < 3; i++) {
      const angle = (i / 3) * Math.PI * 2;
      const subSize = mainSize * 0.7;
      const subGeo = new THREE.SphereGeometry(subSize, 7, 7);
      const sub = new THREE.Mesh(subGeo, leafMat);
      sub.position.set(
        Math.cos(angle) * (mainSize * 0.6),
        trunkHeight - 1,
        Math.sin(angle) * (mainSize * 0.6)
      );
      group.add(sub);
    }
  }

  group.position.set(x, h, z);
  scene.add(group);
}

function add3DRock(x, z) {
  const h = getTerrainHeight(x, z);
  const geo = new THREE.DodecahedronGeometry(1.5, 0);
  const mat = new THREE.MeshLambertMaterial({ color: '#7a7a7a' });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, h + 0.5, z);
  mesh.rotation.set(Math.random(), Math.random(), Math.random());
  scene.add(mesh);
}



function add3DFlower(x, z) {
  const h = getTerrainHeight(x, z);
  const colors = ['#ff5555', '#ffff55', '#55ffff', '#ff55ff'];
  const color = colors[Math.floor(Math.random() * colors.length)];
  const geo = new THREE.SphereGeometry(0.4, 6, 6);
  const mat = new THREE.MeshLambertMaterial({ color: color });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.set(x, h + 0.2, z);
  scene.add(mesh);
}

// ─── SPRITE GENERATOR ───────────────
function createBillboardTexture(drawFn) {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, 128, 128); // Transparent background
  drawFn(ctx, 64, 64);
  const texture = new THREE.CanvasTexture(canvas);
  texture.magFilter = THREE.NearestFilter;
  texture.minFilter = THREE.NearestFilter;
  return texture;
}

function drawTrainerFrame(ctx, x, y, pose) {
  const s = 4; // pixel size
  const legOffset = (pose === 'walk1') ? -s : (pose === 'walk2') ? s : 0;
  const armOffset = (pose === 'walk1') ? s : (pose === 'walk2') ? -s : 0;
  const jumpY = (pose === 'jump') ? -s : 0;

  y += jumpY;

  // Hands
  ctx.fillStyle = '#ffccaa';
  ctx.fillRect(x - 4.5 * s, y - 7 * s + armOffset, 1.5 * s, 3 * s);
  ctx.fillRect(x + 3 * s, y - 7 * s - armOffset, 1.5 * s, 3 * s);

  // Legs
  ctx.fillStyle = '#1144aa';
  ctx.fillRect(x - 2.5 * s, y - 2 * s + legOffset, 2 * s, 5 * s);
  ctx.fillRect(x + 0.5 * s, y - 2 * s - legOffset, 2 * s, 5 * s);

  // Shoes
  ctx.fillStyle = '#333';
  ctx.fillRect(x - 3 * s, y + 2 * s + legOffset, 2.5 * s, s);
  ctx.fillRect(x + 0.5 * s, y + 2 * s - legOffset, 2.5 * s, s);

  // Body / Shirt
  ctx.fillStyle = '#f00'; ctx.fillRect(x - 3 * s, y - 8 * s, 6 * s, 6 * s);

  // Head / Face
  ctx.fillStyle = '#ffccaa'; ctx.fillRect(x - 2 * s, y - 12 * s, 4 * s, 4 * s);
  ctx.fillStyle = '#000'; ctx.fillRect(x - 1.5 * s, y - 10.5 * s, s, s); ctx.fillRect(x + 0.5 * s, y - 10.5 * s, s, s);
  ctx.fillStyle = '#f00'; ctx.fillRect(x - 3 * s, y - 13 * s, 6 * s, 2 * s); // Hat
}

function createPlayer() {
  const parts = {};
  const isFemale = state.trainerGender === 'female';

  // Materials
  const skinMat = new THREE.MeshLambertMaterial({ color: '#ffccaa' });
  const shirtMat = new THREE.MeshLambertMaterial({ color: isFemale ? '#ff85a2' : '#df2020' }); // Pink vs Red
  const pantsMat = new THREE.MeshLambertMaterial({ color: isFemale ? '#20aa90' : '#2040aa' }); // Green/Teal vs Blue
  const blackMat = new THREE.MeshLambertMaterial({ color: '#222222' });
  const hairMat = new THREE.MeshLambertMaterial({ color: isFemale ? '#553311' : '#332211' });
  const hatMat = new THREE.MeshLambertMaterial({ color: isFemale ? '#ffffff' : '#df2020' });
  const hatTrimMat = new THREE.MeshLambertMaterial({ color: isFemale ? '#ff85a2' : '#ffffff' });

  // Torso
  const torsoW = isFemale ? 1.6 : 2.0;
  const torso = new THREE.Mesh(new THREE.BoxGeometry(torsoW, 3, 1.2), shirtMat);
  torso.position.y = 3;

  if (isFemale) {
    const skirt = new THREE.Mesh(new THREE.BoxGeometry(torsoW + 0.2, 1.2, 1.4), pantsMat);
    skirt.position.set(0, -1, 0);
    torso.add(skirt);
  }

  // Head
  const head = new THREE.Mesh(new THREE.BoxGeometry(1.6, 1.6, 1.6), skinMat);
  head.position.set(0, 5.3, 0);

  if (isFemale) {
    // Realistic Multi-part Hair
    const hairTop = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.45, 1.8), hairMat);
    hairTop.position.set(0, 0.6, 0);
    head.add(hairTop);

    const hairBack = new THREE.Mesh(new THREE.BoxGeometry(1.8, 3.2, 0.6), hairMat);
    hairBack.position.set(0, -0.6, -0.7);
    head.add(hairBack);

    const bangGeo = new THREE.BoxGeometry(0.45, 1.6, 0.8);
    const hairL = new THREE.Mesh(bangGeo, hairMat);
    hairL.position.set(-0.7, -0.1, 0.4);
    head.add(hairL);

    const hairR = new THREE.Mesh(bangGeo, hairMat);
    hairR.position.set(0.7, -0.1, 0.4);
    head.add(hairR);
  } else {
    // Only male wears the hat now
    const hat = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.6, 2.2), hatMat);
    hat.position.set(0, 0.6, 0.2);
    head.add(hat);

    const trim = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.2, 2.3), hatTrimMat);
    trim.position.set(0, 0, 0);
    hat.add(trim);
  }

  const eyeGeo = new THREE.BoxGeometry(0.3, 0.3, 0.1);
  const eyeL = new THREE.Mesh(eyeGeo, blackMat);
  eyeL.position.set(-0.4, 0, 0.81);
  head.add(eyeL);
  const eyeR = new THREE.Mesh(eyeGeo, blackMat);
  eyeR.position.set(0.4, 0, 0.81);
  head.add(eyeR);

  // Arms
  const armGeo = new THREE.BoxGeometry(0.8, 2.5, 0.8);
  const armOffset = isFemale ? 1.2 : 1.4;
  const armLRoot = new THREE.Group();
  armLRoot.position.set(-armOffset, 4.2, 0);
  const armL = new THREE.Mesh(armGeo, skinMat);
  armL.position.y = -1;
  armLRoot.add(armL);
  parts.armL = armLRoot;

  const armRRoot = new THREE.Group();
  armRRoot.position.set(armOffset, 4.2, 0);
  const armR = new THREE.Mesh(armGeo, skinMat);
  armR.position.y = -1;
  armRRoot.add(armR);
  parts.armR = armRRoot;

  // Legs
  const legGeo = new THREE.BoxGeometry(1, 2.5, 1);
  const legOffset = isFemale ? 0.45 : 0.6;
  const legLRoot = new THREE.Group();
  legLRoot.position.set(-legOffset, 1.5, 0);
  const legL = new THREE.Mesh(legGeo, pantsMat);
  legL.position.y = -1;
  legLRoot.add(legL);
  parts.legL = legLRoot;

  const legRRoot = new THREE.Group();
  legRRoot.position.set(legOffset, 1.5, 0);
  const legR = new THREE.Mesh(legGeo, pantsMat);
  legR.position.y = -1;
  legRRoot.add(legR);
  parts.legR = legRRoot;

  // Body Group
  const bodyGroup = new THREE.Group();
  bodyGroup.add(torso);
  bodyGroup.add(head);
  bodyGroup.add(armLRoot);
  bodyGroup.add(armRRoot);
  bodyGroup.add(legLRoot);
  bodyGroup.add(legRRoot);
  parts.body = bodyGroup;

  playerContainer = new THREE.Group();
  playerContainer.add(bodyGroup);
  playerContainer.parts = parts;
  scene.add(playerContainer);
}

const _tempV3 = new THREE.Vector3();
let aiFrameCounter = 0;

function updatePokemonsAI() {
  aiFrameCounter++;
  const time = Date.now() * 0.005;
  const playerPos = playerContainer.position;

  // Rarity-based Dynamic Cycling 
  for (let i = state.pokemons.length - 1; i >= 0; i--) {
    const pk = state.pokemons[i];
    // Rare (0.01) chance: ~1/3600 per frame (~60s)
    // Common (0.05) chance: ~1/18000 per frame (~300s)
    const despawnChance = 1 / (360000 * pk.data.rarity);
    if (Math.random() < despawnChance) {
      scene.remove(pk.mesh);
      state.pokemons.splice(i, 1);
    }
  }

  // Maintaining Pokemon count (Respawn)
  if (state.pokemons.length < MAX_POKEMONS_WORLD) {
    spawnSinglePokemon();
  }

  state.pokemons.forEach((pk, idx) => {
    const isPlayerNearby = playerPos.distanceTo(pk.mesh.position) < 80;
    if (!isPlayerNearby && (idx + aiFrameCounter) % 5 !== 0) return;

    const dist = playerPos.distanceTo(pk.mesh.position);

    // Elusive AI: Flee if player is close
    if (dist < 25) {
      _tempV3.subVectors(pk.mesh.position, playerPos).normalize();
      pk.vx = _tempV3.x * 0.4;
      pk.vz = _tempV3.z * 0.4;

      // Teleport if player is VERY close and time passes
      if (dist < 8) {
        pk.lastAction += 1;
        if (pk.lastAction > 100) { // 100 frames
          pk.x = (Math.random() - 0.5) * WORLD_SIZE;
          pk.z = (Math.random() - 0.5) * WORLD_SIZE;
          pk.lastAction = 0;
          showToast("✨ A Pokémon teleported away!");
        }
      }
    } else {
      pk.lastAction = 0;
      // Normal wandering
      if (Math.random() < 0.02) {
        pk.vx = (Math.random() - 0.5) * 0.2;
        pk.vz = (Math.random() - 0.5) * 0.2;
      }
    }

    pk.x += pk.vx;
    pk.z += pk.vz;

    // Reverse & Clamp on boundary
    if (Math.abs(pk.x) > WORLD_SIZE / 2) {
      pk.vx *= -1;
      pk.x = Math.max(-WORLD_SIZE / 2, Math.min(WORLD_SIZE / 2, pk.x));
    }
    if (Math.abs(pk.z) > WORLD_SIZE / 2) {
      pk.vz *= -1;
      pk.z = Math.max(-WORLD_SIZE / 2, Math.min(WORLD_SIZE / 2, pk.z));
    }

    // Despawn logic
    const elapsed = Date.now() - pk.spawnTime;
    if (elapsed > pk.lifespan) {
      if (playerContainer.position.distanceTo(pk.mesh.position) < 20) {
        showToast(`💨 ${pk.data.name} vanished!`);
      }
      scene.remove(pk.mesh);
      state.pokemons = state.pokemons.filter(p => p !== pk);
      return;
    }

    const h = getTerrainHeight(pk.x, pk.z);
    const isMoving = Math.abs(pk.vx) > 0.01 || Math.abs(pk.vz) > 0.01;

    // Animations
    if (isMoving) {
      // Hopping & Tilting
      pk.mesh.position.y = h + 2 + Math.abs(Math.sin(time * 0.1 + pk.wobbleOffset)) * 0.5;
      pk.mesh.rotation.z = Math.sin(time * 0.1 + pk.wobbleOffset) * 0.1;
      pk.mesh.scale.set(1, 1, 1);
    } else {
      // Idle Breathing
      const breathe = 1 + Math.sin(time * 0.05 + pk.wobbleOffset) * 0.05;
      pk.mesh.scale.set(1.05 - breathe * 0.05, breathe, 1.05 - breathe * 0.05);
      pk.mesh.position.y = h + 2 + Math.sin(time * 0.02 + pk.wobbleOffset) * 0.1;
      pk.mesh.rotation.z = 0;
    }

    pk.mesh.position.x = pk.x;
    pk.mesh.position.z = pk.z;

    if (isMoving) {
      pk.mesh.rotation.y = Math.atan2(pk.vx, pk.vz);
    }
  });
}

function spawnSinglePokemon() {
  const data = POKEMON_DATA[Math.floor(Math.random() * POKEMON_DATA.length)];
  const rx = (Math.random() - 0.5) * WORLD_SIZE;
  const rz = (Math.random() - 0.5) * WORLD_SIZE;

  const fx = Math.max(-WORLD_SIZE / 2, Math.min(WORLD_SIZE / 2, rx));
  const fz = Math.max(-WORLD_SIZE / 2, Math.min(WORLD_SIZE / 2, rz));

  const h = getTerrainHeight(fx, fz);
  const voxelModel = createVoxelPokemon(data);
  voxelModel.position.set(fx, h + 2, fz);
  scene.add(voxelModel);

  const isRare = data.rarity < 0.05;
  const lifespan = isRare ? 25000 : 120000; // 25s for rare, 120s for common

  state.pokemons.push({
    data,
    mesh: voxelModel,
    x: fx,
    z: fz,
    vx: (Math.random() - 0.5) * 0.1,
    vz: (Math.random() - 0.5) * 0.1,
    wobbleOffset: Math.random() * Math.PI * 2,
    spawnTime: Date.now(),
    lifespan: lifespan,
    lastAction: 0
  });
}

const materialCache = new Map();
function getSharedMaterial(color) {
  if (!materialCache.has(color)) {
    materialCache.set(color, new THREE.MeshLambertMaterial({ color }));
  }
  return materialCache.get(color);
}

const geometryCache = new Map();
function getSharedGeom(key, createFn) {
  if (!geometryCache.has(key)) geometryCache.set(key, createFn());
  return geometryCache.get(key);
}

function createVoxelPokemon(data) {
  const g = new THREE.Group();
  const c = data.color || '#fff';
  const M = (cl) => getSharedMaterial(cl || c);
  const BK = getSharedMaterial('#111'), WH = getSharedMaterial('#fff');
  const id = data.id;
  const S = (r, s) => getSharedGeom(`s_${r}_${s || 6}`, () => new THREE.SphereGeometry(r, s || 6, s || 6));
  const B = (w, h, d) => getSharedGeom(`b_${w}_${h}_${d}`, () => new THREE.BoxGeometry(w, h, d));
  const CY = (rt, rb, h, s) => getSharedGeom(`cy_${rt}_${rb}_${h}_${s || 6}`, () => new THREE.CylinderGeometry(rt, rb, h, s || 6));
  const CN = (r, h, s) => getSharedGeom(`cn_${r}_${h}_${s || 6}`, () => new THREE.ConeGeometry(r, h, s || 6));

  // Helper: fix for Three.js read-only properties
  function add(p, ch, pos, rot) {
    if (pos) ch.position.set(pos.x, pos.y, pos.z);
    if (rot) ch.rotation.set(rot.x, rot.y, rot.z);
    p.add(ch);
    return ch;
  }

  function eyes(p, y, z, gap, sz) {
    sz = sz || 0.2;
    // Main Eye (White/Type-based)
    add(p, new THREE.Mesh(S(sz, 6), WH), { x: -gap, y, z });
    add(p, new THREE.Mesh(S(sz, 6), WH), { x: gap, y, z });
    // Pupil (Round 12-segment sphere)
    add(p, new THREE.Mesh(S(sz * 0.55, 12), BK), { x: -gap, y, z: z + sz * 0.4 });
    add(p, new THREE.Mesh(S(sz * 0.55, 12), BK), { x: gap, y, z: z + sz * 0.4 });
    // Shimmer
    add(p, new THREE.Mesh(S(sz * 0.2, 4), WH), { x: -gap + sz * 0.2, y: y + sz * 0.2, z: z + sz * 0.45 });
    add(p, new THREE.Mesh(S(sz * 0.2, 4), WH), { x: gap + sz * 0.2, y: y + sz * 0.2, z: z + sz * 0.45 });
  }

  function legs(p, y, gap, len, cl) {
    const m = M(cl || c);
    // Left Leg + Foot
    const l1 = add(p, new THREE.Mesh(B(0.4, len, 0.4), m), { x: -gap, y, z: 0 });
    add(l1, new THREE.Mesh(B(0.45, 0.15, 0.55), m), { x: 0, y: -len / 2, z: 0.1 });
    // Right Leg + Foot
    const l2 = add(p, new THREE.Mesh(B(0.4, len, 0.4), m), { x: gap, y, z: 0 });
    add(l2, new THREE.Mesh(B(0.45, 0.15, 0.55), m), { x: 0, y: -len / 2, z: 0.1 });
  }

  function limb(p, x, y, z, len, cl, rz) {
    const m = M(cl || c);
    const a = new THREE.Mesh(CY(0.16, 0.12, len, 6), m);
    a.position.set(x, y, z);
    if (rz) a.rotation.z = rz;
    p.add(a);
    // Hand/Paw
    add(a, new THREE.Mesh(S(0.18, 6), m), { x: 0, y: -len / 2, z: 0.1 });
    return a;
  }

  function ears(p, y, z, gap, sz, cl) {
    const m = M(cl || c);
    add(p, new THREE.Mesh(CN(sz, sz * 2, 4), m), { x: -gap, y: y + sz, z }, { x: 0.2, y: 0, z: 0.4 });
    add(p, new THREE.Mesh(CN(sz, sz * 2, 4), m), { x: gap, y: y + sz, z }, { x: 0.2, y: 0, z: -0.4 });
  }

  function snout(p, y, z, w, h, d, cl) {
    add(p, new THREE.Mesh(B(w, h, d), M(cl || c)), { x: 0, y, z: z + d / 2 });
    // Nose tip
    add(p, new THREE.Mesh(S(0.08, 4), BK), { x: 0, y: y + h / 4, z: z + d + 0.02 });
  }

  if (id <= 3) {
    // Body
    const bd = add(g, new THREE.Mesh(S(1.1), M('#64a868')), { x: 0, y: 0.2, z: 0 });
    // Plant part
    if (id === 1) { // Bulbasaur: Closed Bulb
      add(g, new THREE.Mesh(S(0.85, 8), M('#4a9a58')), { x: 0, y: 0.95, z: -0.25 });
      // Bulb segments
      for (let i = 0; i < 4; i++) {
        add(g, new THREE.Mesh(B(0.2, 0.9, 0.4), M('#3a8848')), { x: Math.cos(i * 1.5) * 0.4, y: 1.0, z: -0.25 + Math.sin(i * 1.5) * 0.4 }, { x: 0, y: i * 1.5, z: 0.3 });
      }
    } else if (id === 2) { // Ivysaur: Bud
      add(g, new THREE.Mesh(S(0.8, 8), M('#f080a0')), { x: 0, y: 1.0, z: -0.2 });
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        add(g, new THREE.Mesh(B(0.8, 0.1, 1.2), M('#4a8858')), { x: Math.cos(a) * 0.6, y: 0.7, z: -0.2 + Math.sin(a) * 0.6 }, { x: 0.4, y: a, z: 0 });
      }
    } else { // Venusaur: Palm Flower
      add(g, new THREE.Mesh(CY(0.4, 0.5, 0.8, 6), M('#8b5a2b')), { x: 0, y: 0.8, z: -0.2 }); // Trunk
      add(g, new THREE.Mesh(CY(1.8, 1.6, 0.2, 8), M('#f06080')), { x: 0, y: 1.3, z: -0.2 }); // Wide flower
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        add(g, new THREE.Mesh(B(1.5, 0.15, 2.0), M('#3a8848')), { x: Math.cos(a) * 1.1, y: 0.6, z: -0.2 + Math.sin(a) * 1.1 }, { x: 0.3, y: a, z: 0 });
      }
    }
    // Head & Face
    const hd = add(g, new THREE.Mesh(S(0.75), M('#64a868')), { x: 0, y: 0.9, z: 0.65 });
    eyes(hd, 0.1, 0.5, 0.3, 0.2);
    snout(hd, -0.05, 0.4, 0.4, 0.3, 0.15);
    ears(hd, 0.4, 0.1, 0.35, 0.2);
    legs(g, -0.9, 0.4, 0.6, '#64a868');

  } else if (id <= 6) {
    add(g, new THREE.Mesh(CY(0.55, 0.85, 1.8), M('#f8e8c0')), { x: 0, y: 0.2, z: 0 });
    add(g, new THREE.Mesh(CY(0.65, 0.9, 2), M()), { x: 0, y: 0.3, z: 0 });
    const hd = add(g, new THREE.Mesh(S(0.75), M()), { x: 0, y: 1.7, z: 0 });
    eyes(hd, 0.1, 0.6, 0.3, 0.15);
    snout(hd, -0.1, 0.6, 0.35, 0.3, 0.25);
    add(g, new THREE.Mesh(CY(0.12, 0.25, 1.5, 6), M()), { x: 0, y: 0, z: -1.1 }, { x: 1.2, y: 0, z: 0 });
    add(g, new THREE.Mesh(CN(0.3, 0.7, 6), M('#ff4500')), { x: 0, y: 0.5, z: -1.7 });
    add(g, new THREE.Mesh(CN(0.18, 0.5, 6), M('#ffdd00')), { x: 0, y: 0.7, z: -1.7 });
    legs(g, -0.85, 0.35, 0.8);
    limb(g, -0.9, 0.9, 0.2, 0.9, c, 0.5); limb(g, 0.9, 0.9, 0.2, 0.9, c, -0.5);

  } else if (id <= 9) {
    g.add(new THREE.Mesh(S(0.95), M()));
    const hd = add(g, new THREE.Mesh(S(0.65), M()), { x: 0, y: 1.1, z: 0.35 });
    eyes(hd, 0.1, 0.55, 0.25, 0.15);
    snout(hd, -0.05, 0.5, 0.4, 0.3, 0.2);
    ears(hd, 0.4, 0, 0.35, 0.25);
    const sh = add(g, new THREE.Mesh(S(1.05, 8), M('#8B5A2B')), { x: 0, y: 0.1, z: -0.2 });
    sh.scale.set(1, 0.9, 0.7);
    add(g, new THREE.Mesh(B(0.08, 1.5, 0.05), M('#f0e0b0')), { x: 0, y: 0.1, z: -0.65 });
    add(g, new THREE.Mesh(S(0.25, 6), M('#68b8d0')), { x: 0, y: -0.3, z: -1.1 });
    add(g, new THREE.Mesh(S(0.18, 6), M('#68b8d0')), { x: 0, y: -0.1, z: -1.25 });
    legs(g, -0.95, 0.4, 0.55);
    limb(g, -1.0, 0.6, 0.3, 0.8, c, 0.4); limb(g, 1.0, 0.6, 0.3, 0.8, c, -0.4);

  } else if (id <= 12) {
    for (let i = 0; i < 5; i++) {
      add(g, new THREE.Mesh(S(0.4 - i * 0.03, 6), M(i === 0 ? '#78c850' : '#68b848')), { x: 0, y: 0, z: -i * 0.6 });
    }
    add(g, new THREE.Mesh(CY(0.04, 0.04, 0.5, 4), M('#e02020')), { x: -0.1, y: 0.5, z: 0.15 }, { x: 0, y: 0, z: 0.3 });
    add(g, new THREE.Mesh(CY(0.04, 0.04, 0.5, 4), M('#e02020')), { x: 0.1, y: 0.5, z: 0.15 }, { x: 0, y: 0, z: -0.3 });
    for (let i = 1; i < 4; i++) {
      add(g, new THREE.Mesh(B(0.5, 0.06, 0.5), M('#e8e030')), { x: 0, y: 0.1, z: -i * 0.6 });
    }
    eyes(g, 0.35, 0.2, 0.25, 0.15);

  } else if (id <= 15) {
    g.add(new THREE.Mesh(CY(0.45, 0.65, 1.6, 6), M()));
    const hd = add(g, new THREE.Mesh(S(0.5, 6), M()), { x: 0, y: 1.2, z: 0 });
    eyes(hd, 0.1, 0.45, 0.25, 0.15);
    if (id === 15) {
      const wm = M('#ddeeff');
      add(g, new THREE.Mesh(B(1.4, 0.08, 0.7), wm), { x: -0.9, y: 0.8, z: 0 });
      add(g, new THREE.Mesh(B(1.4, 0.08, 0.7), wm), { x: 0.9, y: 0.8, z: 0 });
      limb(g, -0.85, 0.4, 0.3, 0.85, '#ddd', 0.5); limb(g, 0.85, 0.4, 0.3, 0.85, '#ddd', -0.5);
      legs(g, -0.95, 0.3, 0.5);
    } else {
      add(g, new THREE.Mesh(CN(0.12, 0.6, 4), M('#ddd')), { x: 0, y: 1.7, z: 0.15 });
    }

  } else if (id <= 18) {
    g.add(new THREE.Mesh(S(0.85), M('#a08050')));
    add(g, new THREE.Mesh(S(0.65), M('#f0e0c0')), { x: 0, y: -0.15, z: 0.35 });
    const hd = add(g, new THREE.Mesh(S(0.55), M('#a08050')), { x: 0, y: 1, z: 0.2 });
    eyes(hd, 0.1, 0.45, 0.25, 0.15);
    snout(hd, -0.05, 0.5, 0.35, 0.25, 0.15);
    add(hd, new THREE.Mesh(CN(0.1, 0.4, 4), M('#f0a080')), { x: 0, y: -0.05, z: 0.55 }, { x: -Math.PI / 2, y: 0, z: 0 });
    add(g, new THREE.Mesh(B(1.6, 0.12, 0.9), M('#8a6a3a')), { x: -1.1, y: 0.2, z: 0 }, { x: 0, y: 0, z: 0.25 });
    add(g, new THREE.Mesh(B(1.6, 0.12, 0.9), M('#8a6a3a')), { x: 1.1, y: 0.2, z: 0 }, { x: 0, y: 0, z: -0.25 });
    add(g, new THREE.Mesh(B(0.6, 0.08, 0.8), M('#c09060')), { x: 0, y: 0.15, z: -0.9 }, { x: -0.2, y: 0, z: 0 });
    legs(g, -0.85, 0.3, 0.45);

  } else if (id <= 20) {
    g.add(new THREE.Mesh(S(0.75), M('#a040a0')));
    const hd = add(g, new THREE.Mesh(S(0.5), M('#a040a0')), { x: 0, y: 0.75, z: 0.35 });
    add(g, new THREE.Mesh(S(0.5), M('#f0e0d0')), { x: 0, y: -0.1, z: 0.4 });
    eyes(hd, 0.1, 0.45, 0.25, 0.15);
    snout(hd, -0.05, 0.4, 0.3, 0.25, 0.15);
    add(g, new THREE.Mesh(B(0.08, 0.15, 0.05), WH), { x: -0.06, y: 0.55, z: 0.7 });
    add(g, new THREE.Mesh(B(0.08, 0.15, 0.05), WH), { x: 0.06, y: 0.55, z: 0.7 });
    ears(hd, 0.4, 0.1, 0.3, 0.25);
    add(g, new THREE.Mesh(CY(0.05, 0.04, 1.2, 4), M('#a040a0')), { x: 0, y: 0.1, z: -0.9 }, { x: 0.6, y: 0, z: 0 });
    legs(g, -0.75, 0.3, 0.4, '#a040a0');

  } else if (id <= 24) {
    for (let i = 0; i < 6; i++) {
      add(g, new THREE.Mesh(S(0.38 - i * 0.02, 6), M()), { x: Math.sin(i * 0.7) * 0.4, y: 0.3 - i * 0.12, z: -i * 0.5 });
    }
    eyes(g, 0.6, 0.3, 0.16, 0.08);
    add(g, new THREE.Mesh(B(0.04, 0.02, 0.35), M('#f00')), { x: 0, y: 0.2, z: 0.45 });
    if (id === 24) {
      add(g, new THREE.Mesh(B(1.2, 0.8, 0.15), M('#c070a8')), { x: 0, y: 0.3, z: -0.3 });
      add(g, new THREE.Mesh(S(0.12, 4), M('#f8d030')), { x: 0, y: 0.4, z: -0.22 });
    }

  } else if (id <= 26) {
    g.add(new THREE.Mesh(S(0.85), M()));
    const hd = add(g, new THREE.Mesh(S(0.65), M()), { x: 0, y: 1.05, z: 0.15 });
    eyes(hd, 0.1, 0.55, 0.25, 0.15);
    snout(hd, -0.1, 0.5, 0.3, 0.2, 0.15);
    add(hd, new THREE.Mesh(S(0.14, 6), M('#e03030')), { x: -0.42, y: -0.05, z: 0.45 });
    add(hd, new THREE.Mesh(S(0.14, 6), M('#e03030')), { x: 0.42, y: -0.05, z: 0.45 });
    // Long Pikachu Ears
    add(g, new THREE.Mesh(CN(0.15, 1.1, 4), M()), { x: -0.4, y: 1.75, z: 0 }, { x: 0, y: 0, z: 0.25 });
    add(g, new THREE.Mesh(CN(0.15, 1.1, 4), M()), { x: 0.4, y: 1.75, z: 0 }, { x: 0, y: 0, z: -0.25 });
    add(g, new THREE.Mesh(CN(0.1, 0.3, 4), BK), { x: -0.5, y: 2.3, z: 0 }, { x: 0, y: 0, z: 0.25 });
    add(g, new THREE.Mesh(CN(0.1, 0.3, 4), BK), { x: 0.5, y: 2.3, z: 0 }, { x: 0, y: 0, z: -0.25 });
    // Tail
    add(g, new THREE.Mesh(B(0.7, 0.08, 0.15), M('#8B5A2B')), { x: 0, y: 0.3, z: -0.8 });
    add(g, new THREE.Mesh(B(0.6, 0.08, 0.15), M('#8B5A2B')), { x: 0, y: 0.1, z: -0.8 });
    add(g, new THREE.Mesh(CY(0.08, 0.06, 0.7, 4), M('#8B5A2B')), { x: 0, y: 0.2, z: -0.9 }, { x: 0.7, y: 0, z: 0 });
    add(g, new THREE.Mesh(B(0.5, 0.6, 0.12), M('#f8d030')), { x: 0, y: 0.8, z: -1.1 }, { x: 0, y: 0, z: 0.7 });
    legs(g, -0.85, 0.3, 0.45);
    limb(g, -0.8, 0.5, 0.3, 0.5, c, 0.3); limb(g, 0.8, 0.5, 0.3, 0.5, c, -0.3);
    legs(g, -0.85, 0.3, 0.45);
    add(hd, new THREE.Mesh(S(0.06, 4), BK), { x: 0, y: 0, z: 0.6 });

  } else if (id <= 38) {
    g.add(new THREE.Mesh(S(0.75), M()));
    const hd = add(g, new THREE.Mesh(S(0.55), M()), { x: 0, y: 0.95, z: 0.4 });
    eyes(hd, 0.1, 0.45, 0.25, 0.15);
    snout(hd, -0.05, 0.5, 0.35, 0.25, 0.2);
    ears(hd, 0.4, 0.1, 0.3, 0.2);
    const nt = id === 38 ? 9 : 6;
    for (let i = 0; i < nt; i++) {
      const a = (i / nt) * Math.PI * 0.8 - Math.PI * 0.4;
      add(g, new THREE.Mesh(CN(0.2, 1.3, 6), M(id === 38 ? '#f0d0a0' : '#c06838')), { x: Math.sin(a) * 0.5, y: 0.4, z: -0.9 - Math.cos(a) * 0.2 }, { x: 0.7, y: 0, z: a * 0.4 });
    }
    legs(g, -0.75, 0.3, 0.45);
    limb(g, -0.8, 0.4, 0.3, 0.5, c, 0.4); limb(g, 0.8, 0.4, 0.3, 0.5, c, -0.4);

  } else if (id <= 40) {
    g.add(new THREE.Mesh(S(1, 10, 10), M()));
    eyes(g, 0.3, 0.9, 0.35, 0.25);
    add(g, new THREE.Mesh(S(0.22, 6), M()), { x: -0.15, y: 1, z: 0.15 });
    ears(g, 0.8, 0.2, 0.6, 0.3);
    limb(g, -0.95, 0, 0.2, 0.45, c, 0.5); limb(g, 0.95, 0, 0.2, 0.45, c, -0.5);
    legs(g, -0.85, 0.3, 0.25);

  } else if (id <= 42) {
    g.add(new THREE.Mesh(S(0.7, 8, 8), M()));
    eyes(g, 0.3, 0.6, 0.3, 0.15);
    add(g, new THREE.Mesh(B(0.4, 0.15, 0.1), M('#ff4060')), { x: 0, y: -0.15, z: 0.65 });
    // Wings
    add(g, new THREE.Mesh(B(2.2, 0.08, 1.2), M('#5858a0')), { x: -1.4, y: 0.3, z: 0 }, { x: 0, y: 0, z: 0.15 });
    add(g, new THREE.Mesh(B(2.2, 0.08, 1.2), M('#5858a0')), { x: 1.4, y: 0.3, z: 0 }, { x: 0, y: 0, z: -0.15 });
    ears(g, 0.8, 0, 0.25, 0.3);

  } else if (id <= 45) {
    g.add(new THREE.Mesh(S(0.75), M('#5070b0')));
    eyes(g, 0.45, 0.55, 0.28, 0.2);
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      add(g, new THREE.Mesh(CN(0.18, 0.9, 4), M('#3a9a44')), { x: Math.cos(a) * 0.25, y: 0.9, z: Math.sin(a) * 0.25 }, { x: 0, y: 0, z: Math.cos(a) * 0.35 });
    }
    if (id === 45) {
      add(g, new THREE.Mesh(S(0.6, 6), M('#e04848')), { x: 0, y: 1.1, z: 0 });
      snout(g, 0.6, 0.5, 0.2, 0.2, 0.1, '#e04848');
    }
    legs(g, -0.75, 0.28, 0.35);

  } else if (id <= 51) {
    add(g, new THREE.Mesh(CY(0.5, 0.7, 1.1, 8), M()), { x: 0, y: 0.3, z: 0 });
    eyes(g, 0.65, 0.45, 0.22, 0.18);
    snout(g, 0.45, 0.5, 0.3, 0.25, 0.15, '#f0a0a0');
    add(g, new THREE.Mesh(CY(1, 1.2, 0.3, 8), M('#8a6a3a')), { x: 0, y: -0.3, z: 0 });
    if (id === 51) {
      limb(g, -0.65, 0.3, 0.1, 0.8, c, 0.6); limb(g, 0.65, 0.3, 0.1, 0.8, c, -0.6);
    }

  } else if (id <= 59) {
    g.add(new THREE.Mesh(S(0.85), M()));
    const hd = add(g, new THREE.Mesh(S(0.6), M()), { x: 0, y: 0.95, z: 0.3 });
    eyes(hd, 0.1, 0.5, 0.25, 0.15);
    snout(hd, -0.05, 0.5, 0.4, 0.25, 0.2);
    ears(hd, 0.45, 0, 0.35, 0.2);
    legs(g, -0.85, 0.38, 0.55);
    limb(g, -0.8, 0.4, 0.2, 0.5, c, 0.5); limb(g, 0.8, 0.4, 0.2, 0.5, c, -0.5);
    add(g, new THREE.Mesh(CY(0.07, 0.04, 1, 4), M()), { x: 0, y: 0.15, z: -1 }, { x: 0.7, y: 0, z: 0 });
    if (id <= 53) {
      add(g, new THREE.Mesh(S(0.12, 6), M('#f8d030')), { x: 0, y: 1.45, z: 0.35 });
    }
    if (id === 54 || id === 55) {
      snout(hd, -0.1, 0.55, 0.45, 0.35, 0.4); // Psyduck beak
    }

  } else if (id <= 68) {
    g.add(new THREE.Mesh(CY(0.55, 0.75, 1.7, 8), M()));
    const hd = add(g, new THREE.Mesh(S(0.65), M()), { x: 0, y: 1.55, z: 0 });
    eyes(hd, 0.1, 0.55, 0.28, 0.16);
    snout(hd, -0.05, 0.5, 0.4, 0.3, 0.2);
    ears(hd, 0.45, 0, 0.35, 0.25);
    legs(g, -0.95, 0.38, 0.75);
    limb(g, -0.95, 0.3, 0, 1.1, c, 0.3); limb(g, 0.95, 0.3, 0, 1.1, c, -0.3);
    if (id >= 66) {
      add(g, new THREE.Mesh(B(1.2, 0.15, 0.8), M('#c0c0d8')), { x: 0, y: 0.7, z: 0 });
      snout(hd, -0.1, 0.5, 0.5, 0.4, 0.3); // Machamp/Machoke snout
    }

  } else if (id <= 76) {
    g.add(new THREE.Mesh(S(0.95), M()));
    eyes(g, 0.4, 0.75, 0.35, 0.25);
    snout(g, 0.3, 0.8, 0.4, 0.3, 0.2); // Poliwag mouth area
    if (id <= 71) {
      add(g, new THREE.Mesh(CY(0.08, 0.08, 1.3, 4), M('#70a830')), { x: 0, y: -1.1, z: 0 });
      add(g, new THREE.Mesh(CN(0.12, 0.4, 4), M('#3a8830')), { x: -0.3, y: 0.7, z: 0.3 });
    } else if (id <= 73) {
      for (let i = 0; i < 4; i++) {
        const a = i * 1.6;
        add(g, new THREE.Mesh(CY(0.06, 0.03, 1.3, 4), M()), { x: Math.sin(a) * 0.4, y: -1.1, z: Math.cos(a) * 0.4 });
      }
    } else {
      limb(g, -1.15, 0, 0, 1.0, c, 0.4); limb(g, 1.15, 0, 0, 1.0, c, -0.4);
      legs(g, -0.95, 0.4, 0.4);
    }

  } else if (id <= 78) {
    const bd = add(g, new THREE.Mesh(CY(0.55, 0.65, 1.8, 8), M('#f5deb3')), { x: 0, y: 0, z: -0.2 }, { x: Math.PI / 2, y: 0, z: 0 });
    const hd = add(g, new THREE.Mesh(S(0.45), M('#f5deb3')), { x: 0, y: 0.6, z: 0.8 });
    eyes(hd, 0.1, 0.4, 0.22, 0.15);
    snout(hd, -0.05, 0.4, 0.3, 0.25, 0.2);
    for (let i = 0; i < 5; i++) {
      add(g, new THREE.Mesh(CN(0.18, 0.7, 4), M(i % 2 ? '#ff4500' : '#ffaa00')), { x: 0, y: 0.75 + i * 0.12, z: 0.35 - i * 0.25 });
    }
    legs(g, -0.85, 0.32, 0.9, '#f5deb3');

  } else if (id <= 94) {
    g.add(new THREE.Mesh(S(1, 10, 10), M()));
    eyes(g, 0.3, 0.85, 0.45, 0.35);
    for (let i = 0; i < 2; i++) {
      add(g, new THREE.Mesh(CN(0.2, 0.6, 4), M()), { x: (i === 0 ? -0.6 : 0.6), y: 1, z: 0 });
    }
    if (id >= 93) {
      limb(g, -1.5, 0.2, 0, 0.7, c, 0.6); limb(g, 1.5, 0.2, 0, 0.7, c, -0.6);
    }
    if (id === 94) {
      for (let i = 0; i < 3; i++) {
        add(g, new THREE.Mesh(CN(0.2, 0.6, 4), M()), { x: (i - 1) * 0.4, y: 0.8, z: -0.7 });
      }
    }

  } else if (id === 95) {
    for (let i = 0; i < 7; i++) {
      const r = 0.55 - i * 0.04;
      add(g, new THREE.Mesh(S(r, 6), M('#b8b0a0')), { x: Math.sin(i * 0.5) * 0.3, y: 2.2 - i * 0.65, z: 0 });
    }
    eyes(g, 2.3, 0.45, 0.22, 0.15);
    add(g, new THREE.Mesh(CN(0.15, 0.5, 4), M('#aaa')), { x: 0, y: 2.9, z: 0 });

  } else if (id === 129 || id === 130) {
    if (id === 129) {
      const bd = add(g, new THREE.Mesh(S(0.7, 8, 6), M('#e08830')), { x: 0, y: 0, z: 0 });
      bd.scale.set(1, 0.65, 1.3);
      eyes(g, 0.15, 0.65, 0.3, 0.18);
      snout(g, 0.05, 0.7, 0.5, 0.4, 0.2, '#f8d030'); // Magikarp whiskers
      add(g, new THREE.Mesh(CN(0.4, 0.8, 4), M('#e08830')), { x: 0, y: 0.15, z: -1 }, { x: Math.PI / 2, y: 0, z: 0 });
      add(g, new THREE.Mesh(CN(0.25, 0.6, 3), M('#f8d030')), { x: 0, y: 0.6, z: 0 });
    } else {
      for (let i = 0; i < 6; i++) {
        add(g, new THREE.Mesh(S(0.6 - i * 0.03, 6), M('#4878b8')), { x: Math.sin(i * 0.5) * 0.5, y: 1.5 - i * 0.6, z: 0 });
      }
      eyes(g, 1.6, 0.6, 0.3, 0.2);
      add(g, new THREE.Mesh(CN(0.25, 0.8, 4), M('#2848a0')), { x: 0, y: 2.3, z: 0 });
      add(g, new THREE.Mesh(CY(0.03, 0.02, 0.8, 3), WH), { x: -0.35, y: 1.4, z: 0.4 }, { x: 0, y: 0, z: 0.4 });
      add(g, new THREE.Mesh(CY(0.03, 0.02, 0.8, 3), WH), { x: 0.35, y: 1.4, z: 0.4 }, { x: 0, y: 0, z: -0.4 });
    }

  } else if (id === 131) {
    g.add(new THREE.Mesh(S(1.15), M('#7898d0')));
    add(g, new THREE.Mesh(S(0.9), M('#f0e8d0')), { x: 0, y: -0.3, z: 0.4 });
    const sh = add(g, new THREE.Mesh(S(1, 8), M('#808890')), { x: 0, y: 0.5, z: -0.2 });
    sh.scale.set(1, 0.5, 0.8);
    for (let i = 0; i < 3; i++) {
      add(g, new THREE.Mesh(S(0.15, 4), M('#707880')), { x: (i - 1) * 0.5, y: 0.8, z: -0.2 });
    }
    add(g, new THREE.Mesh(CY(0.28, 0.35, 1.4, 8), M('#7898d0')), { x: 0, y: 1.3, z: 0.4 });
    const hd = add(g, new THREE.Mesh(S(0.45), M('#7898d0')), { x: 0, y: 2.1, z: 0.5 });
    eyes(hd, 0.1, 0.38, 0.22, 0.15);
    snout(hd, -0.05, 0.35, 0.3, 0.2, 0.15);
    add(g, new THREE.Mesh(CN(0.1, 0.4, 4), M('#aaa')), { x: 0, y: 2.5, z: 0.5 });
    limb(g, -1.2, -0.2, 0.3, 0.8, '#7898d0', 0.6); limb(g, 1.2, -0.2, 0.3, 0.8, '#7898d0', -0.6);

  } else if (id === 132) {
    const bd = add(g, new THREE.Mesh(S(0.85, 10, 10), M('#b898d0')), { x: 0, y: 0, z: 0 });
    bd.scale.set(1.2, 0.7, 1);
    add(g, new THREE.Mesh(S(0.08, 4), BK), { x: -0.3, y: 0.15, z: 0.55 });
    add(g, new THREE.Mesh(S(0.08, 4), BK), { x: 0.3, y: 0.15, z: 0.55 });
    add(g, new THREE.Mesh(B(0.25, 0.06, 0.04), BK), { x: 0, y: 0, z: 0.6 });

  } else if (id === 133) {
    g.add(new THREE.Mesh(S(0.8), M('#c8a060')));
    const hd = add(g, new THREE.Mesh(S(0.55), M('#c8a060')), { x: 0, y: 0.95, z: 0.25 });
    eyes(hd, 0.1, 0.45, 0.25, 0.18);
    snout(hd, -0.05, 0.4, 0.35, 0.25, 0.2);
    const collar = add(g, new THREE.Mesh(S(0.55, 8, 8), M('#f0e8d0')), { x: 0, y: 0.4, z: 0.2 });
    collar.scale.y = 0.6;
    add(g, new THREE.Mesh(CN(0.18, 0.7, 4), M('#c8a060')), { x: -0.35, y: 1.55, z: 0.2 });
    add(g, new THREE.Mesh(CN(0.18, 0.7, 4), M('#c8a060')), { x: 0.35, y: 1.55, z: 0.2 });
    add(g, new THREE.Mesh(CN(0.3, 1.2, 6), M('#c8a060')), { x: 0, y: 0.6, z: -0.9 }, { x: 0.6, y: 0, z: 0 });
    add(g, new THREE.Mesh(S(0.2, 6), M('#f0e8d0')), { x: 0, y: 1, z: -1.1 });
    add(hd, new THREE.Mesh(S(0.06, 4), BK), { x: 0, y: -0.05, z: 0.5 });
    legs(g, -0.8, 0.3, 0.45, '#c8a060');

  } else if (id === 143) {
    g.add(new THREE.Mesh(S(1.5, 10, 10), M('#304848')));
    add(g, new THREE.Mesh(S(1.15, 8, 8), M('#d4c89a')), { x: 0, y: -0.15, z: 0.5 });
    add(g, new THREE.Mesh(S(0.6, 8, 8), M('#d4c89a')), { x: 0, y: 0.7, z: 0.9 });
    add(g, new THREE.Mesh(B(0.35, 0.06, 0.04), BK), { x: -0.4, y: 0.8, z: 1.35 });
    add(g, new THREE.Mesh(B(0.35, 0.06, 0.04), BK), { x: 0.4, y: 0.8, z: 1.35 });
    add(g, new THREE.Mesh(B(0.08, 0.12, 0.05), WH), { x: -0.1, y: 0.4, z: 1.4 });
    add(g, new THREE.Mesh(B(0.08, 0.12, 0.05), WH), { x: 0.1, y: 0.4, z: 1.4 });
    add(g, new THREE.Mesh(CN(0.15, 0.3, 4), M('#304848')), { x: 0.7, y: 1.2, z: 0.6 });
    legs(g, -1.35, 0.55, 0.6, '#304848');
    limb(g, -1.5, -0.2, 0.4, 0.8, '#304848', 0.5); limb(g, 1.5, -0.2, 0.4, 0.8, '#304848', -0.5);

  } else if (id >= 144 && id <= 146) {
    g.add(new THREE.Mesh(S(0.95), M()));
    const hd = add(g, new THREE.Mesh(S(0.55), M()), { x: 0, y: 1.15, z: 0.2 });
    eyes(hd, 0.1, 0.45, 0.25, 0.18);
    snout(hd, -0.1, 0.45, 0.3, 0.25, 0.35, '#d0a030'); // Beak
    add(hd, new THREE.Mesh(CN(0.1, 0.5, 4), M('#d0a030')), { x: 0, y: -0.05, z: 0.55 }, { x: -Math.PI / 2, y: 0, z: 0 });
    add(g, new THREE.Mesh(B(2.2, 0.12, 1.1), M()), { x: -1.5, y: 0.4, z: 0 }, { x: 0, y: 0, z: 0.15 });
    add(g, new THREE.Mesh(B(2.2, 0.12, 1.1), M()), { x: 1.5, y: 0.4, z: 0 }, { x: 0, y: 0, z: -0.15 });
    if (id === 144) {
      add(g, new THREE.Mesh(B(0.1, 0.08, 2), M('#5080c0')), { x: 0, y: 0.1, z: -1.5 });
      for (let i = 0; i < 3; i++) {
        add(g, new THREE.Mesh(CY(0.04, 0.03, 0.5, 4), M('#5080c0')), { x: (i - 1) * 0.15, y: 1.6, z: 0 });
      }
    } else if (id === 145) {
      for (let i = 0; i < 4; i++) {
        add(g, new THREE.Mesh(CN(0.15, 0.7, 4), M()), { x: (i - 1.5) * 0.3, y: 1.5, z: -0.1 });
      }
    } else {
      for (let i = 0; i < 3; i++) {
        add(g, new THREE.Mesh(CN(0.2, 0.9, 4), M('#ff4500')), { x: (i - 1) * 0.25, y: 1.5, z: 0 });
      }
      add(g, new THREE.Mesh(CN(0.35, 1.5, 6), M('#ff6600')), { x: 0, y: 0.3, z: -1.3 }, { x: Math.PI / 2, y: 0, z: 0 });
    }

  } else if (id >= 147 && id <= 149) {
    if (id <= 148) {
      for (let i = 0; i < 6; i++) {
        add(g, new THREE.Mesh(S(0.4 - i * 0.03, 6), M()), { x: Math.sin(i * 0.55) * 0.35, y: 0.25 - i * 0.12, z: -i * 0.5 });
      }
      eyes(g, 0.45, 0.35, 0.16, 0.08);
      add(g, new THREE.Mesh(CN(0.08, 0.4, 4), M('#ccc')), { x: 0, y: 0.8, z: 0 });
      if (id === 148) {
        add(g, new THREE.Mesh(B(0.6, 0.08, 0.4), M('#a0c0e0')), { x: -0.5, y: 0.5, z: 0 });
        add(g, new THREE.Mesh(B(0.6, 0.08, 0.4), M('#a0c0e0')), { x: 0.5, y: 0.5, z: 0 });
        add(g, new THREE.Mesh(S(0.12, 6), M('#4488ff')), { x: 0, y: -0.3, z: -1.5 });
      }
    } else {
      add(g, new THREE.Mesh(CY(0.7, 0.9, 2, 8), M('#e0a040')), { x: 0, y: 0.3, z: 0 });
      add(g, new THREE.Mesh(CY(0.55, 0.7, 1.5, 8), M('#f0e0b0')), { x: 0, y: 0.3, z: 0.15 });
      const hd = add(g, new THREE.Mesh(S(0.65), M('#e0a040')), { x: 0, y: 1.7, z: 0 });
      eyes(hd, 0.1, 0.55, 0.28, 0.18);
      snout(hd, -0.1, 0.5, 0.5, 0.4, 0.3);
      legs(g, -0.85, 0.4, 0.8, '#e0a040');
      limb(g, -1.0, 0.9, 0.4, 0.9, '#e0a040', 0.4); limb(g, 1.0, 0.9, 0.4, 0.9, '#e0a040', -0.4);
      add(g, new THREE.Mesh(CY(0.15, 0.08, 1.5, 6), M('#e0a040')), { x: 0, y: 0, z: -1.2 }, { x: 0.6, y: 0, z: 0 });
    }

  } else if (id === 150) { // Mewtwo (Sleek Bipedal Warrior)
    const pc = '#c8b0d8', pu = '#8060a0';
    // Torso (Two sections for definition)
    const upper = add(g, new THREE.Mesh(B(1.1, 1.2, 0.8), M(pc)), { x: 0, y: 0.6, z: 0 });
    const lower = add(g, new THREE.Mesh(B(0.8, 0.8, 0.7), M(pc)), { x: 0, y: -0.2, z: 0 });
    // Head (Egg shape)
    const hd = add(g, new THREE.Mesh(S(0.6, 8), M(pc)), { x: 0, y: 1.8, z: 0.1 });
    eyes(hd, 0.05, 0.5, 0.25, 0.15);
    // Characteristic Horns/Ears
    add(hd, new THREE.Mesh(CN(0.12, 0.4, 4), M(pc)), { x: -0.25, y: 0.55, z: -0.1 }, { x: 0, y: 0, z: 0.3 });
    add(hd, new THREE.Mesh(CN(0.12, 0.4, 4), M(pc)), { x: 0.25, y: 0.55, z: -0.1 }, { x: 0, y: 0, z: -0.3 });
    // ICONIC Neck Tube
    add(g, new THREE.Mesh(CY(0.16, 0.16, 1.4, 6), M(pu)), { x: 0, y: 1.05, z: -0.35 }, { x: 0.35, y: 0, z: 0 });
    // Tail (Thick Base to Long Curve)
    const t1 = add(g, new THREE.Mesh(CY(0.35, 0.4, 1.2, 6), M(pu)), { x: 0, y: -0.2, z: -0.4 }, { x: 1.2, y: 0, z: 0 });
    const t2 = add(t1, new THREE.Mesh(CY(0.3, 0.35, 1.2, 6), M(pu)), { x: 0, y: -1.1, z: 0 }, { x: 0.3, y: 0, z: 0 });
    add(t2, new THREE.Mesh(S(0.35, 6), M(pu)), { x: 0, y: -0.6, z: 0 });
    // Detailed Limbs
    limb(g, -0.7, 0.8, 0.1, 1.1, pc, 0.3); limb(g, 0.7, 0.8, 0.1, 1.1, pc, -0.3); // Arms
    legs(g, -0.45, -0.4, 1.0, pc); // Muscular Legs
    add(g, new THREE.Mesh(B(1.6, 0.12, 0.9), M(pu)), { x: 0, y: upper.position.y, z: 0 }); // Chest plate vibe

  } else if (id === 151) { // Mew (Small Mythical)
    const mc = '#f0a8c0';
    // Small Pear Body
    add(g, new THREE.Mesh(S(0.65, 8), M(mc)), { x: 0, y: 0, z: 0 });
    // Head (Large eyes, cute profile)
    const hd = add(g, new THREE.Mesh(S(0.55), M(mc)), { x: 0, y: 0.85, z: 0.25 });
    add(hd, new THREE.Mesh(S(0.22, 6), WH), { x: -0.22, y: 0.05, z: 0.42 }); // Large white eyes
    add(hd, new THREE.Mesh(S(0.22, 6), WH), { x: 0.22, y: 0.05, z: 0.42 });
    add(hd, new THREE.Mesh(S(0.12, 6), BK), { x: -0.22, y: 0.05, z: 0.58 }); // Pupils
    add(hd, new THREE.Mesh(S(0.12, 6), BK), { x: 0.22, y: 0.05, z: 0.58 });
    // Large pointed ears
    add(hd, new THREE.Mesh(CN(0.15, 0.5, 4), M(mc)), { x: -0.3, y: 0.45, z: 0 }, { x: 0, y: 0, z: 0.4 });
    add(hd, new THREE.Mesh(CN(0.15, 0.5, 4), M(mc)), { x: 0.3, y: 0.45, z: 0 }, { x: 0, y: 0, z: -0.4 });
    // SIGNATURE Long Thin Tail
    let last = g;
    let tz = -0.5, ty = -0.2, ta = 0.5;
    for (let i = 0; i < 5; i++) {
      const seg = add(last, new THREE.Mesh(CY(0.08 - i * 0.01, 0.08 - i * 0.01, 0.8, 4), M(mc)), { x: 0, y: ty, z: tz }, { x: ta, y: 0, z: 0 });
      last = seg; tz = 0; ty = -0.4; ta = -0.2;
    }
    add(last, new THREE.Mesh(S(0.15, 6), M(mc)), { x: 0, y: -0.4, z: 0 }); // Bulbous tip
    // Large Feet
    const l1 = add(g, new THREE.Mesh(B(0.3, 0.5, 0.3), M(mc)), { x: -0.35, y: -0.4, z: 0.1 });
    add(l1, new THREE.Mesh(B(0.4, 0.15, 0.7), M(mc)), { x: 0, y: -0.25, z: 0.2 });
    const l2 = add(g, new THREE.Mesh(B(0.3, 0.5, 0.3), M(mc)), { x: 0.35, y: -0.4, z: 0.1 });
    add(l2, new THREE.Mesh(B(0.4, 0.15, 0.7), M(mc)), { x: 0, y: -0.25, z: 0.2 });
    limb(g, -0.5, 0.3, 0.2, 0.7, mc, 0.6); limb(g, 0.5, 0.3, 0.2, 0.7, mc, -0.6); // Small arms

  } else {
    g.add(new THREE.Mesh(S(0.95), M()));
    eyes(g, 0.2, 0.85, 0.35, 0.13);
    legs(g, -0.95, 0.38, 0.5);
  }

  g.scale.set(1.5, 1.5, 1.5);
  return g;
}


function spawnPokemons() {
  for (let i = 0; i < MAX_POKEMONS_WORLD; i++) {
    spawnSinglePokemon();
  }
}



// ─── GAME LOGIC ─────────────────────────────────────────────────────────────
function animate() {
  requestAnimationFrame(animate);
  const delta = clock.getDelta();

  try {
    if (!currentEncounter && !state.activeCatch) {
      updateMovement(delta);
      updateCamera();
      updatePokemonsAI();
      checkEncounters();
    }
    if (state.activeCatch) {
      updateCatchMinigame(delta);
    }

    const activeCamera = cameraState.is2DMode ? orthoCamera : camera;
    renderer.render(scene, activeCamera);
  } catch (e) {
    console.error("Render loop error:", e);
  }
}

function updateMovement(delta) {
  const isUp = keys['KeyW'] || keys['ArrowUp'] || mobileKeys['up'];
  const isDown = keys['KeyS'] || keys['ArrowDown'] || mobileKeys['down'];
  const isLeft = keys['KeyA'] || keys['ArrowLeft'] || mobileKeys['left'];
  const isRight = keys['KeyD'] || keys['ArrowRight'] || mobileKeys['right'];
  const isJump = keys['Space'] || mobileKeys['jump'];
  const isSprint = keys['ShiftLeft'] || keys['ShiftRight'] || mobileKeys['sprint'];

  const groundH = getTerrainHeight(playerContainer.position.x, playerContainer.position.z);

  // Get active camera's forward and right vectors (ignoring Y)
  const activeCamera = cameraState.is2DMode ? orthoCamera : camera;
  const camDirection = new THREE.Vector3();
  activeCamera.getWorldDirection(camDirection);
  camDirection.y = 0;
  camDirection.normalize();

  const camRight = new THREE.Vector3().crossVectors(camDirection, new THREE.Vector3(0, 1, 0)).normalize();

  const moveDir = new THREE.Vector3(0, 0, 0);
  if (isUp) moveDir.add(camDirection);
  if (isDown) moveDir.add(camDirection.clone().negate());
  if (isLeft) moveDir.add(camRight.clone().negate());
  if (isRight) moveDir.add(camRight);

  // Stamina logic
  const wantsToSprint = isSprint;

  // Lock sprint when stamina runs low; unlock only at STAMINA_RECOVERY threshold
  if (stamina < STAMINA_MIN_SPRINT) staminaDepleted = true;
  if (staminaDepleted && stamina >= STAMINA_RECOVERY) staminaDepleted = false;

  const canSprint = !staminaDepleted && stamina > STAMINA_MIN_SPRINT;
  const isActuallySprinting = wantsToSprint && canSprint && moveDir.length() > 0;

  if (isActuallySprinting) {
    stamina = Math.max(0, stamina - STAMINA_DRAIN);
  } else {
    // Always regen slowly after any depletion to make recovery feel meaningful
    const regenRate = staminaDepleted ? STAMINA_REGEN_SLOW : STAMINA_REGEN;
    stamina = Math.min(100, stamina + regenRate);
  }

  // Update HUD stamina bar
  const bar = document.getElementById('stamina-bar');
  if (bar) {
    bar.style.width = stamina + '%';
    bar.classList.toggle('depleted', staminaDepleted || stamina < 20);
  }

  const currentSpeed = isActuallySprinting ? PLAYER_SPD * 2 : PLAYER_SPD;
  const parts = playerContainer.parts;
  const time = Date.now() * 0.01;

  // Swimming Logic
  const isSwimming = groundH < -1.7; // Approx neck deep
  const speedMult = isSwimming ? 0.35 : 1.0;

  if (isSwimming) {
    const isMoving = moveDir.length() > 0;
    // Swim bob & position (neck above water)
    playerContainer.position.y = Math.max(groundH, -0.8 + Math.sin(time * (isMoving ? 0.5 : 0.2)) * 0.1);
    playerYVel = 0;
    isGrounded = false;

    if (isMoving) {
      // Normal vs Sprint Swimming
      const swimFast = isActuallySprinting ? 1.6 : 0.8;
      parts.body.rotation.x = isActuallySprinting ? Math.PI / 2.5 : Math.PI / 3.5;

      // Active paddle animation
      const paddle = Math.sin(time * 3 * swimFast);
      parts.armL.rotation.x = paddle * 0.8;
      parts.armR.rotation.x = -paddle * 0.8;
      parts.legL.rotation.x = -paddle * 0.4;
      parts.legR.rotation.x = paddle * 0.4;
    } else {
      parts.body.rotation.x = 0.15; // Natural slight tilt
      // Idle "treading water" animation
      const tread = Math.sin(time * 1.5) * 0.15;
      parts.armL.rotation.x = 0.4 + tread;
      parts.armR.rotation.x = 0.4 + tread;
      parts.legL.rotation.x = 0.2 - tread;
      parts.legR.rotation.x = 0.2 - tread;
    }
  } else if (!isGrounded) {
    // Jump Pose (Reset tilt)
    parts.body.rotation.x = 0;
    parts.legL.rotation.x = -0.5;
    parts.legR.rotation.x = 0.5;
    parts.armL.rotation.x = 0.5;
    parts.armR.rotation.x = -0.5;
  } else if (moveDir.length() > 0) {
    // Walk cycle (Reset tilt)
    parts.body.rotation.x = 0;
    const walkSpeed = isActuallySprinting ? 3.0 : 1.2;
    const angle = Math.sin(time * walkSpeed) * 0.6;
    parts.legL.rotation.x = angle;
    parts.legR.rotation.x = -angle;
    parts.armL.rotation.x = -angle;
    parts.armR.rotation.x = angle;
  } else {
    // Idle (Reset tilt)
    parts.body.rotation.x = 0;
    Object.values(parts).forEach(p => {
      if (p.rotation) p.rotation.x += (0 - p.rotation.x) * 0.1;
    });
  }

  // Horizontal Movement with speed multiplier
  if (moveDir.length() > 0) {
    moveDir.normalize();
    const nextPos = playerContainer.position.clone().addScaledVector(moveDir, currentSpeed * speedMult);

    // Sliding Collision Check
    const canMoveTo = (nx, nz) => {
      const r = 0.6; // Player collision radius
      const check = (px, pz) => {
        const tx = Math.floor((px + WORLD_SIZE / 2) / TILE_SIZE);
        const tz = Math.floor((pz + WORLD_SIZE / 2) / TILE_SIZE);
        if (tx < 0 || tx >= GRID_CELLS || tz < 0 || tz >= GRID_CELLS) return 1;
        return state.obstacleMap[tz * GRID_CELLS + tx];
      };
      return !(check(nx - r, nz - r) || check(nx + r, nz - r) ||
        check(nx - r, nz + r) || check(nx + r, nz + r));
    };

    if (canMoveTo(nextPos.x, nextPos.z)) {
      playerContainer.position.copy(nextPos);
    } else {
      // Slide on X
      if (canMoveTo(nextPos.x, playerContainer.position.z)) {
        playerContainer.position.x = nextPos.x;
      }
      // Slide on Z
      else if (canMoveTo(playerContainer.position.x, nextPos.z)) {
        playerContainer.position.z = nextPos.z;
      }
    }

    // Face movement direction — apply to body group or container
    const targetRot = Math.atan2(moveDir.x, moveDir.z);
    playerContainer.rotation.y = targetRot;

    state.steps++;
  }

  // Gravity logic (disable when swimming)
  if (!isSwimming) {
    if (isJump && isGrounded) {
      playerYVel = JUMP_FORCE;
      isGrounded = false;
    }

    if (!isGrounded) {
      playerContainer.position.y += playerYVel;
      playerYVel -= GRAVITY;
      if (playerContainer.position.y <= groundH) {
        playerContainer.position.y = groundH;
        playerYVel = 0;
        isGrounded = true;
      }
    } else {
      playerContainer.position.y = groundH;
    }
  }

  playerContainer.position.x = Math.max(-WORLD_SIZE / 2, Math.min(WORLD_SIZE / 2, playerContainer.position.x));
  playerContainer.position.z = Math.max(-WORLD_SIZE / 2, Math.min(WORLD_SIZE / 2, playerContainer.position.z));
}

function updateCamera() {
  // Smooth Zoom
  cameraState.radius += (cameraState.targetRadius - cameraState.radius) * 0.1;

  if (cameraState.is2DMode) {
    // 2D Mode: Harvest Moon Style (Isometric/Dimetric)
    const aspect = window.innerWidth / window.innerHeight;
    const zoomScale = (cameraState.radius / 2) * 0.9;
    orthoCamera.left = -zoomScale * aspect;
    orthoCamera.right = zoomScale * aspect;
    orthoCamera.top = zoomScale;
    orthoCamera.bottom = -zoomScale;
    orthoCamera.updateProjectionMatrix();

    // Use fixed angles for the "Locked" 2D feel (45 degrees pitch, 45 degrees yaw)
    const fixedPhi = Math.PI / 3; // 60 degrees down
    const fixedTheta = Math.PI / 4; // 45 degrees sidesways

    const camX = playerContainer.position.x + 100 * Math.sin(fixedTheta) * Math.cos(fixedPhi);
    const camZ = playerContainer.position.z + 100 * Math.cos(fixedTheta) * Math.cos(fixedPhi);
    const camY = playerContainer.position.y + 100 * Math.sin(fixedPhi);

    orthoCamera.position.set(camX, camY, camZ);
    orthoCamera.lookAt(playerContainer.position.x, playerContainer.position.y, playerContainer.position.z);
  } else {
    // 3D Mode: Third-Person Orbital
    const camX = playerContainer.position.x + cameraState.radius * Math.sin(cameraState.theta) * Math.cos(cameraState.phi);
    const camZ = playerContainer.position.z + cameraState.radius * Math.cos(cameraState.theta) * Math.cos(cameraState.phi);
    const camY = playerContainer.position.y + cameraState.radius * Math.sin(cameraState.phi);

    camera.position.set(camX, camY, camZ);
    camera.lookAt(playerContainer.position.x, playerContainer.position.y + 4, playerContainer.position.z);
  }
}

function checkEncounters() {
  if (encounterCooldown > 0) {
    encounterCooldown--;
    return;
  }

  for (const pk of state.pokemons) {
    const dist = playerContainer.position.distanceTo(pk.mesh.position);
    if (dist < ENCOUNTER_DIST) {
      triggerEncounter(pk);
      break;
    }
  }
}

function triggerEncounter(pk) {
  currentEncounter = pk;
  document.getElementById('enc-name').textContent = pk.data.name;
  document.getElementById('enc-type').textContent = pk.data.type;
  document.getElementById('encounter-modal').classList.remove('hidden');

  // Play Pokemon Cry
  SynthSFX.playPokemonCry(pk.data);

  // Draw encounter Pokémon (official sprite)
  const canvas = document.getElementById('encounter-canvas');
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const img = new Image();
  img.crossOrigin = "anonymous";
  img.src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pk.data.id}.png`;
  img.onload = () => {
    // Sharp pixel art scaling
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, 10, 10, 140, 140);
  };
}

function doCatch() {
  if (!currentEncounter) return;
  const pk = currentEncounter;
  document.getElementById('encounter-modal').classList.add('hidden');

  // Start Catch Minigame
  state.activeCatch = pk;
  state.catchProgress = 40; // Start at 40%
  document.getElementById('catch-minigame').classList.remove('hidden');

  currentEncounter = null;
}

function updateCatchMinigame(delta) {
  if (!state.activeCatch) return;

  const pk = state.activeCatch;
  const rarityFactor = 1 / pk.data.rarity; // Common(0.05)->20, Rare(0.01)->100
  // Depletion rate: 16% to 40% per second
  const decayRate = 10 + (rarityFactor * 0.3);

  state.catchProgress -= decayRate * delta;

  // Update UI bar
  const bar = document.getElementById('catch-bar-fill');
  if (bar) bar.style.width = Math.max(0, state.catchProgress) + '%';

  if (state.catchProgress <= 0) {
    finishCatch(false);
  } else if (state.catchProgress >= 100) {
    finishCatch(true);
  }
}

function handleCatchTap() {
  if (!state.activeCatch) return;
  const pk = state.activeCatch;
  const rarityFactor = 1 / pk.data.rarity;
  // Difficulty: Common -> +10.2%. Rare -> +3%.
  const gain = Math.max(1.8, 12 - (rarityFactor * 0.09));

  state.catchProgress = Math.min(105, state.catchProgress + gain);
  SynthSFX.playTick();
}

function finishCatch(success) {
  const pk = state.activeCatch;
  if (!pk) return;
  state.activeCatch = null;
  document.getElementById('catch-minigame').classList.add('hidden');

  // Remove from world regardless of result
  scene.remove(pk.mesh);
  state.pokemons = state.pokemons.filter(p => p !== pk);

  if (success) {
    // Secondary Probability Check (Final Catch Chance)
    // Common (0.05) -> 95%, Rare (0.01) -> 59%
    const finalChance = 0.5 + (pk.data.rarity * 9);

    if (Math.random() < finalChance) {
      state.caught.push(pk.data);
      showCatchResult('🎉', `${pk.data.name} Caught!`);
      showToast(`✨ You obtained ${pk.data.name}!`);
      updatePokedexHUD();
      SynthSFX.playSuccess();
    } else {
      showCatchResult('💢', `Oh no! ${pk.data.name} broke free!`);
      showToast(`⚠️ ${pk.data.name} escaped at the last second!`);
      SynthSFX.playFail();
    }
  } else {
    showCatchResult('💨', `${pk.data.name} Fled!`);
    SynthSFX.playFail();
  }
  encounterCooldown = 150;
}

function doRun() {
  document.getElementById('encounter-modal').classList.add('hidden');
  currentEncounter = null;
  encounterCooldown = 80;
}

// ─── UI & HUD ───────────────────────────────────────────────────────────────
function updateHUD() {
  document.getElementById('steps-val').textContent = Math.floor(state.steps / 8).toLocaleString();
  document.getElementById('caught-val').textContent = state.caught.length;
  const px = Math.floor(playerContainer.position.x + WORLD_SIZE / 2);
  const pz = Math.floor(playerContainer.position.z + WORLD_SIZE / 2);
  document.getElementById('pos-val').textContent = `${px}m, ${pz}m`;
}

function showCatchResult(emoji, msg) {
  const el = document.getElementById('catch-result');
  document.getElementById('catch-anim-box').textContent = emoji;
  document.getElementById('catch-msg').textContent = msg;
  el.classList.remove('hidden');
  setTimeout(() => el.classList.add('hidden'), 2000);
}

function showToast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 3000);
}

function updateMinimap() {
  const mctx = document.getElementById('minimap').getContext('2d');
  const size = 120;
  const tileS = size / GRID_CELLS; // 1.2

  // Draw Terrain
  for (let z = 0; z < GRID_CELLS; z++) {
    for (let x = 0; x < GRID_CELLS; x++) {
      const type = getTile(x, z);
      if (type === TILE_TYPES.WATER) mctx.fillStyle = '#3366aa';
      else if (type === TILE_TYPES.PATH) mctx.fillStyle = '#c8b89a';
      else mctx.fillStyle = '#1a3a2a'; // Grass

      mctx.fillRect(x * tileS, z * tileS, tileS + 0.1, tileS + 0.1);
    }
  }

  // Draw Pokémon as dots
  mctx.fillStyle = '#44ff44';
  state.pokemons.forEach(pk => {
    const ppx = (pk.mesh.position.x + WORLD_SIZE / 2) / WORLD_SIZE * size;
    const ppz = (pk.mesh.position.z + WORLD_SIZE / 2) / WORLD_SIZE * size;
    mctx.fillRect(ppx - 1, ppz - 1, 2, 2);
  });

  // Player Indicator (Directional Triangle)
  const px = (playerContainer.position.x + WORLD_SIZE / 2) / WORLD_SIZE * size;
  const pz = (playerContainer.position.z + WORLD_SIZE / 2) / WORLD_SIZE * size;
  const rot = playerContainer.children[0].rotation.y; // Trainer facing

  mctx.save();
  mctx.translate(px, pz);
  // No rotation needed for 📍, let's keep it upright for visibility
  mctx.font = '14px Arial';
  mctx.textAlign = 'center';
  mctx.textBaseline = 'middle';
  mctx.fillText('📍', 0, 0);
  mctx.restore();
}

const thumbCache = new Map();
let thumbRenderer, thumbScene, thumbCamera;

function initThumbRenderer() {
  thumbRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  thumbRenderer.setSize(100, 100);
  thumbScene = new THREE.Scene();
  thumbCamera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  thumbCamera.position.set(5, 5, 5);
  thumbCamera.lookAt(0, 0, 0);

  const light1 = new THREE.DirectionalLight(0xffffff, 1);
  light1.position.set(5, 10, 5);
  thumbScene.add(light1);
  thumbScene.add(new THREE.AmbientLight(0xffffff, 0.6));
}

function generatePokemonThumb(pkData) {
  if (thumbCache.has(pkData.id)) return thumbCache.get(pkData.id);
  if (!thumbRenderer) initThumbRenderer();

  // Create model
  const model = createVoxelPokemon(pkData);
  model.scale.set(1.2, 1.2, 1.2);
  thumbScene.add(model);

  // Render
  thumbRenderer.render(thumbScene, thumbCamera);
  const dataURL = thumbRenderer.domElement.toDataURL();

  // Cleanup
  thumbScene.remove(model);
  // Manual cleanup for geometries/materials not needed as we use cache

  thumbCache.set(pkData.id, dataURL);
  return dataURL;
}

function updatePokedexHUD() {
  const container = document.getElementById('dex-content');
  if (!container) return;
  container.innerHTML = '';

  if (state.caught.length === 0) {
    container.innerHTML = '<p style="text-align:center; padding: 20px; color: #888;">No Pokémon caught yet.</p>';
    return;
  }

  const unique = Array.from(new Set(state.caught.map(p => p.name)))
    .map(name => state.caught.find(p => p.name === name));

  unique.forEach(pk => {
    const item = document.createElement('div');
    item.className = 'dex-item';
    item.onclick = () => showDexDetail(pk);
    const spriteUrl = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pk.id}.png`;
    const thumbUrl = generatePokemonThumb(pk);

    item.innerHTML = `
      <div class="dex-thumb-container">
        <div class="dex-icon" title="Official Artwork">
          <img src="${spriteUrl}">
        </div>
        <div class="dex-3d-thumb" title="3D Voxel Model">
          <img src="${thumbUrl}" style="width:100%; height:100%;">
        </div>
      </div>
      <div class="dex-info">
        <div class="dex-name">${pk.name}</div>
        <div class="dex-type">${pk.type}</div>
      </div>
    `;
    container.appendChild(item);
  });
}

let detailRenderer, detailScene, detailCamera, detailModel;
let isDetailDragging = false;
let lastDetailMouseX = 0;
let lastDetailMouseY = 0;

function showDexDetail(pk) {
  const modal = document.getElementById('dex-detail-modal');
  modal.classList.remove('hidden');

  document.getElementById('dex-detail-name').textContent = pk.name;
  document.getElementById('dex-detail-type').textContent = pk.type;
  document.getElementById('dex-detail-sprite').src = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pk.id}.png`;
  document.getElementById('dex-detail-desc').textContent = `Species: ${pk.name}. This is a detailed 3D voxel reconstruction of ${pk.name}. You can click and drag the model to rotate it in any direction and see all its features!`;

  const container = document.getElementById('dex-3d-viewport');
  if (!detailRenderer) {
    detailRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    detailRenderer.setSize(container.clientWidth, container.clientHeight);
    container.appendChild(detailRenderer.domElement);

    detailScene = new THREE.Scene();
    detailCamera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    detailCamera.position.set(0, 4, 10);
    detailCamera.lookAt(0, 1, 0);

    const light = new THREE.DirectionalLight(0xffffff, 1);
    light.position.set(5, 10, 5);
    detailScene.add(light);
    detailScene.add(new THREE.AmbientLight(0xffffff, 0.7));

    // Drag to rotate logic (Horizontal and Vertical)
    container.addEventListener('mousedown', e => {
      isDetailDragging = true;
      lastDetailMouseX = e.clientX;
      lastDetailMouseY = e.clientY;
    });
    window.addEventListener('mousemove', e => {
      if (!isDetailDragging || !detailModel) return;
      const dx = e.clientX - lastDetailMouseX;
      const dy = e.clientY - lastDetailMouseY;

      detailModel.rotation.y += dx * 0.01;
      detailModel.rotation.x = Math.max(-0.8, Math.min(0.8, detailModel.rotation.x + dy * 0.01));

      lastDetailMouseX = e.clientX;
      lastDetailMouseY = e.clientY;
    });
    window.addEventListener('mouseup', () => isDetailDragging = false);

    // Animation loop for detail view
    function animateDetail() {
      requestAnimationFrame(animateDetail);
      if (!modal.classList.contains('hidden')) {
        // Only auto-rotate Y if not dragging
        if (detailModel && !isDetailDragging) detailModel.rotation.y += 0.01;
        detailRenderer.render(detailScene, detailCamera);
      }
    }
    animateDetail();
  }

  // Cleanup old model
  if (detailModel) {
    detailScene.remove(detailModel);
    detailModel.traverse(child => {
      if (child.geometry) child.geometry.dispose();
      if (child.material) {
        if (Array.isArray(child.material)) child.material.forEach(m => m.dispose());
        else child.material.dispose();
      }
    });
  }

  // Add new model
  const detailPk = { ...pk }; // Clone to avoid reference issues
  detailModel = createVoxelPokemon(detailPk);
  detailModel.scale.set(1.5, 1.5, 1.5);
  detailModel.rotation.set(0, 0, 0); // Reset rotation for new model
  detailScene.add(detailModel);
}

// ─── PROCEDURAL AUDIO (SYNTH BGM v3) ────────────────────────────────────────
const SynthBGM = {
  ctx: null,
  gain: null,
  isPlaying: false,
  bpm: 130,
  step: 0,
  melody: [
    261.63, 0, 329.63, 392.00, 440.00, 392.00, 329.63, 0,
    293.66, 0, 329.63, 392.00, 349.23, 329.63, 293.66, 0
  ],
  bass: [65.41, 0, 98.00, 0, 110.00, 0, 87.31, 0], // C G A F
  chords: [
    [261.63, 329.63, 392.00], // C Maj
    [196.00, 246.94, 293.66], // G Maj
    [220.00, 261.63, 329.63], // A Min
    [174.61, 220.00, 261.63]  // F Maj
  ],
  maxGain: 2,
  currentVolume: 0.5,
  timeout: null,

  init() {
    if (this.ctx) return;
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.gain = this.ctx.createGain();
    this.gain.gain.value = this.currentVolume * this.maxGain;
    this.gain.connect(this.ctx.destination);

    const updateIcon = () => {
      const icon = document.getElementById('vol-mute-icon');
      if (icon) icon.textContent = this.currentVolume === 0 ? '🔇' : '🔈';
    };

    // Slider listener
    const slider = document.getElementById('volume-slider');
    if (slider) {
      slider.addEventListener('input', (e) => {
        this.currentVolume = parseFloat(e.target.value);
        this.gain.gain.setTargetAtTime(this.currentVolume * this.maxGain, this.ctx.currentTime, 0.05);
        updateIcon();
      });
    }

    // Mute icon listener (toggles volume)
    const muteIcon = document.getElementById('vol-mute-icon');
    if (muteIcon) {
      muteIcon.addEventListener('click', () => {
        if (this.currentVolume > 0) {
          this.lastVolume = this.currentVolume;
          this.currentVolume = 0;
        } else {
          this.currentVolume = this.lastVolume || 0.5;
        }
        if (slider) slider.value = this.currentVolume;
        this.gain.gain.setTargetAtTime(this.currentVolume * this.maxGain, this.ctx.currentTime, 0.05);
        updateIcon();
      });
    }
  },
  lastVolume: 0.5,

  play() {
    if (this.isPlaying || !this.ctx) return;
    this.isPlaying = true;
    if (this.ctx.state === 'suspended') this.ctx.resume();
    this.loop();
  },

  loop() {
    if (!this.isPlaying) return;
    const now = this.ctx.currentTime;
    const stepDur = 60 / (this.bpm * 2);

    // Lead (Pulse/Square) - Beepy & Fast
    const freqM = this.melody[this.step % this.melody.length];
    if (freqM > 0) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(freqM, now);
      g.gain.setValueAtTime(0, now);
      g.gain.linearRampToValueAtTime(0.08, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
      osc.connect(g);
      g.connect(this.gain);
      osc.start(now);
      osc.stop(now + 0.2);
    }

    // Harmony (Stabs) - Pulse
    if (this.step % 4 === 0) {
      const chord = this.chords[Math.floor(this.step / 4) % this.chords.length];
      chord.forEach(f => {
        const osc = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(f * 2, now); // Higher pulse
        g.gain.setValueAtTime(0, now);
        g.gain.linearRampToValueAtTime(0.03, now + 0.05);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
        osc.connect(g);
        g.connect(this.gain);
        osc.start(now);
        osc.stop(now + 0.5);
      });
    }

    // Bass (Triangle) - Deep & Steady
    const freqB = this.bass[Math.floor(this.step / 2) % this.bass.length];
    if (this.step % 2 === 0 && freqB > 0) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freqB, now);
      g.gain.setValueAtTime(0, now);
      g.gain.linearRampToValueAtTime(0.12, now + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.connect(g);
      g.connect(this.gain);
      osc.start(now);
      osc.stop(now + 0.5);
    }

    this.step++;
    this.timeout = setTimeout(() => this.loop(), stepDur * 1000);
  }
};

// ─── PROCEDURAL SFX (SYNTH SFX) ──────────────────────────────────────────────
const SynthSFX = {
  playTick() {
    if (!SynthBGM.ctx) return;
    const now = SynthBGM.ctx.currentTime;
    const osc = SynthBGM.ctx.createOscillator();
    const g = SynthBGM.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(800, now);
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(0.1, now + 0.01);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.1);
    osc.connect(g);
    g.connect(SynthBGM.gain);
    osc.start(now);
    osc.stop(now + 0.15);
  },

  playSuccess() {
    if (!SynthBGM.ctx) return;
    const now = SynthBGM.ctx.currentTime;
    [523.25, 659.25, 783.99, 1046.50].forEach((f, i) => {
      const osc = SynthBGM.ctx.createOscillator();
      const g = SynthBGM.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(f, now + i * 0.1);
      g.gain.setValueAtTime(0, now + i * 0.1);
      g.gain.linearRampToValueAtTime(0.1, now + i * 0.1 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.2);
      osc.connect(g);
      g.connect(SynthBGM.gain);
      osc.start(now + i * 0.1);
      osc.stop(now + i * 0.1 + 0.3);
    });
  },

  playFail() {
    if (!SynthBGM.ctx) return;
    const now = SynthBGM.ctx.currentTime;
    [293.66, 220.00, 146.83].forEach((f, i) => {
      const osc = SynthBGM.ctx.createOscillator();
      const g = SynthBGM.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(f, now + i * 0.15);
      g.gain.setValueAtTime(0, now + i * 0.15);
      g.gain.linearRampToValueAtTime(0.15, now + i * 0.15 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.15 + 0.4);
      osc.connect(g);
      g.connect(SynthBGM.gain);
      osc.start(now + i * 0.15);
      osc.stop(now + i * 0.15 + 0.5);
    });
  },

  playPokemonCry(pkData) {
    if (!SynthBGM.ctx) return;
    const now = SynthBGM.ctx.currentTime;
    const seed = pkData.id;
    const baseFreq = 200 + (seed % 300) + (pkData.name.length * 10);
    const type = pkData.rarity < 0.02 ? 'sawtooth' : 'square';

    // Sequence: 3 notes for a distinct "Pokemon" feel
    const notes = [
      { f: baseFreq, d: 0.08, v: 0.1 },
      { f: baseFreq * 1.4, d: 0.08, v: 0.08 },
      { f: baseFreq * 0.7, d: 0.15, v: 0.12 }
    ];

    notes.forEach((n, i) => {
      const osc = SynthBGM.ctx.createOscillator();
      const g = SynthBGM.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(n.f, now + i * 0.08);
      g.gain.setValueAtTime(0, now + i * 0.08);
      g.gain.linearRampToValueAtTime(n.v, now + i * 0.08 + 0.01);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + n.d);
      osc.connect(g);
      g.connect(SynthBGM.gain);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + n.d + 0.1);
    });
  }
};

// Add close detail listener
document.getElementById('close-detail').addEventListener('click', () => {
  document.getElementById('dex-detail-modal').classList.add('hidden');
});

// ─── SETUP HANDLERS ──────────────────────────────────────────────────────────
window.addEventListener('keydown', e => {
  keys[e.code] = true;
  if (e.key === ' ') e.preventDefault();

  // Mash C Key for catching
  if ((e.code === 'KeyC' || e.key.toLowerCase() === 'c') && state.activeCatch) {
    handleCatchTap();
  }
});
window.addEventListener('keyup', e => {
  keys[e.code] = false;
});
window.addEventListener('blur', () => {
  for (const k in keys) keys[k] = false;
  for (const k in mobileKeys) mobileKeys[k] = false;
});

// ─── AUTHENTICATION (HASHED) ───────────────────────────────────────────────
function hashString(str) {
  let hash = 5381;
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 33) ^ str.charCodeAt(i);
  }
  return (hash >>> 0).toString(16);
}

document.getElementById('start-btn').addEventListener('click', () => {
  const nameInput = document.getElementById('access-name');
  const errorEl = document.getElementById('access-error');
  const trainerName = nameInput.value.trim().toLowerCase();

  // Hashed whitelist
  const hashedWhitelist = ['7ee62179', '62e5df0c', 'ab75f93'];
  const inputHash = hashString(trainerName);

  if (hashedWhitelist.includes(inputHash)) {
    // Automated Gender Assignment
    state.trainerGender = (inputHash === '7ee62179') ? 'male' : 'female';

    // Start BGM (Synth)
    SynthBGM.init();
    SynthBGM.play();

    document.getElementById('title-screen').classList.add('hidden');
    document.getElementById('game-screen').classList.remove('hidden');
    init3D();
  } else {
    errorEl.classList.remove('hidden');
    nameInput.style.borderColor = '#ff4d4f';
    setTimeout(() => {
      errorEl.classList.add('hidden');
      nameInput.style.borderColor = 'rgba(247,201,72,0.3)';
    }, 2000);
  }
});


document.getElementById('access-name').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') document.getElementById('start-btn').click();
});

document.getElementById('btn-catch').addEventListener('click', doCatch);
document.getElementById('btn-run').addEventListener('click', doRun);

// Pokedex Listeners
document.getElementById('dex-toggle').addEventListener('click', () => {
  updatePokedexHUD();
  document.getElementById('pokedex-panel').classList.toggle('hidden');
});
document.getElementById('close-dex').addEventListener('click', () => {
  document.getElementById('pokedex-panel').classList.add('hidden');
});

document.getElementById('view-toggle').addEventListener('click', () => {
  cameraState.is2DMode = !cameraState.is2DMode;
  const btn = document.getElementById('view-toggle');
  btn.textContent = cameraState.is2DMode ? "🎥 2D" : "🎥 3D";

  // Reset angles for clean transition
  if (cameraState.is2DMode) {
    cameraState.phi = Math.PI / 2;
    cameraState.theta = 0;
  }
});

function mobileBtn(id, key) {
  const el = document.getElementById(id);
  if (!el) return;

  const startHandler = e => {
    e.preventDefault();
    mobileKeys[key] = true;
    el.classList.add('active');
  };
  const endHandler = e => {
    e.preventDefault();
    mobileKeys[key] = false;
    el.classList.remove('active');
  };

  el.addEventListener('touchstart', startHandler, { passive: false });
  el.addEventListener('touchend', endHandler, { passive: false });
  el.addEventListener('touchcancel', endHandler, { passive: false });
  el.addEventListener('mousedown', startHandler);
  el.addEventListener('mouseup', endHandler);
  el.addEventListener('mouseleave', endHandler);
}

mobileBtn('btn-up', 'up');
mobileBtn('btn-down', 'down');
mobileBtn('btn-left', 'left');
mobileBtn('btn-right', 'right');
mobileBtn('btn-jump', 'jump');
mobileBtn('sprint-btn', 'sprint');
