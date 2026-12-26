// Generated architectural "film": procedural Three.js scenes with a slow camera move.
// Stand-in for client footage. Loaded with dynamic import() so three.js never blocks first paint.
import * as THREE from "three";
import { seeded } from "@/lib/random";

export type ShotKind = "tower" | "villa" | "city" | "resort";
export type Grade = "dusk" | "night" | "desert" | "sea" | "clay";
export type Shot = { kind: ShotKind; grade: Grade; seed: string };

type GradeDef = {
  top: string; horizon: string; below: string; ground: string;
  sun: string; sunI: number; sunElev: number; sunAz: number;
  hemiSky: string; hemiGround: string; hemiI: number;
  win: string; winI: number; winOn: number;
  glass: string; render: string; slab: string; green: string; water: string;
  exposure: number; fog: [number, number] | null; lamps: boolean;
};

const GRADES: Record<Grade, GradeDef> = {
  dusk: {
    top: "#1c2335", horizon: "#e3955f", below: "#e3955f", ground: "#3b332f",
    sun: "#ffb27a", sunI: 3.3, sunElev: 0.13, sunAz: 0.95,
    hemiSky: "#6d7da8", hemiGround: "#3a2a24", hemiI: 0.55,
    win: "#ffc27a", winI: 1.3, winOn: 0.28,
    glass: "#8a95a3", render: "#e2d8c8", slab: "#cbb9a0", green: "#26301f", water: "#132a33",
    exposure: 0.95, fog: [180, 1300], lamps: true,
  },
  night: {
    top: "#04060c", horizon: "#1f2b4a", below: "#1f2b4a", ground: "#0b0c10",
    sun: "#8ea4ff", sunI: 0.5, sunElev: 0.35, sunAz: 0.9,
    hemiSky: "#2a3658", hemiGround: "#0a0a0e", hemiI: 0.35,
    win: "#ffc985", winI: 1.6, winOn: 0.3,
    glass: "#4c5768", render: "#8c877e", slab: "#6c675f", green: "#111611", water: "#070f15",
    exposure: 1.1, fog: [220, 1400], lamps: true,
  },
  desert: {
    top: "#5d86b5", horizon: "#f1c48b", below: "#f1c48b", ground: "#b89470",
    sun: "#fff0d2", sunI: 3.4, sunElev: 0.32, sunAz: 0.4,
    hemiSky: "#9fbde0", hemiGround: "#8a6a4a", hemiI: 0.9,
    win: "#fff2d8", winI: 0.6, winOn: 0.12,
    glass: "#93a7ba", render: "#efe7d8", slab: "#d7cdbb", green: "#4a5a32", water: "#1f6f80",
    exposure: 0.8, fog: [300, 1600], lamps: false,
  },
  sea: {
    top: "#3d7a93", horizon: "#f3dcb8", below: "#f3dcb8", ground: "#cdb999",
    sun: "#ffe2b6", sunI: 3.2, sunElev: 0.16, sunAz: 0.75,
    hemiSky: "#a9c6cf", hemiGround: "#6a5a44", hemiI: 0.75,
    win: "#ffe6b0", winI: 1.4, winOn: 0.25,
    glass: "#5f7f8a", render: "#f0ebe1", slab: "#d8d0c2", green: "#2f4a2c", water: "#0f3a46",
    exposure: 0.85, fog: [260, 1500], lamps: false,
  },
  // White massing model: the "still render" before grading.
  clay: {
    top: "#d4d2ca", horizon: "#f1f0e9", below: "#f1f0e9", ground: "#e2dfd6",
    sun: "#ffffff", sunI: 2.6, sunElev: 0.6, sunAz: 0.7,
    hemiSky: "#ffffff", hemiGround: "#bdb9ae", hemiI: 0.75,
    win: "#ffffff", winI: 0, winOn: 0,
    glass: "#c9cdcd", render: "#eeebe4", slab: "#e4e0d7", green: "#dcd9d0", water: "#cfd5d4",
    exposure: 0.9, fog: null, lamps: false,
  },
};

const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`;
const SKY_FRAG = /* glsl */ `
uniform vec3 uTop; uniform vec3 uHorizon; uniform vec3 uBelow; uniform vec3 uSunDir; uniform vec3 uSun; uniform float uGlow;
varying vec3 vDir;
void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 col = mix(uHorizon, uTop, pow(smoothstep(0.0, 0.65, h), 0.65));
  col = mix(col, uBelow, smoothstep(-0.02, -0.4, h));
  float s = max(dot(d, uSunDir), 0.0);
  col += uSun * uGlow * (pow(s, 900.0) * 6.0 + pow(s, 16.0) * 0.35 + pow(s, 3.0) * 0.12);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

type Built = { scene: THREE.Scene; camera: THREE.PerspectiveCamera; update: (t: number) => void; exposure: number; dispose: () => void };

/** Collects everything we create so a scene can be disposed in one go. */
class Bag {
  items: { dispose: () => void }[] = [];
  add<T extends { dispose: () => void }>(x: T) { this.items.push(x); return x; }
  dispose() { this.items.forEach((i) => i.dispose()); this.items = []; }
}

const unitBox = () => new THREE.BoxGeometry(1, 1, 1);

function buildShot(shot: Shot, renderer: THREE.WebGLRenderer): Built {
  const g = GRADES[shot.grade];
  const rand = seeded(`${shot.seed}:${shot.kind}`);
  const bag = new Bag();
  const scene = new THREE.Scene();
  const clay = shot.grade === "clay";

  // Sky + environment (glass and water reflect the same sky)
  const sunDir = new THREE.Vector3(Math.cos(g.sunAz) * Math.cos(g.sunElev), Math.sin(g.sunElev), Math.sin(g.sunAz) * Math.cos(g.sunElev)).normalize();
  const skyMat = bag.add(new THREE.ShaderMaterial({
    vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, side: THREE.BackSide, depthWrite: false,
    uniforms: {
      uTop: { value: new THREE.Color(g.top) }, uHorizon: { value: new THREE.Color(g.horizon) }, uBelow: { value: new THREE.Color(g.below) },
      uSunDir: { value: sunDir }, uSun: { value: new THREE.Color(g.sun) }, uGlow: { value: clay ? 0 : 1 },
    },
  }));
  const skyGeo = bag.add(new THREE.SphereGeometry(1, 32, 16));
  const sky = new THREE.Mesh(skyGeo, skyMat);
  sky.scale.setScalar(3000);
  sky.frustumCulled = false;
  sky.renderOrder = -1;
  scene.add(sky);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  const envSky = new THREE.Mesh(skyGeo, skyMat);
  envSky.scale.setScalar(50);
  envScene.add(envSky);
  const envRT = bag.add(pmrem.fromScene(envScene, 0.02));
  pmrem.dispose();
  scene.environment = envRT.texture;
  scene.environmentIntensity = clay ? 0.6 : 0.9;
  if (g.fog) scene.fog = new THREE.Fog(new THREE.Color(g.horizon), g.fog[0], g.fog[1]);

  // Light
  scene.add(new THREE.HemisphereLight(g.hemiSky, g.hemiGround, g.hemiI));
  const sun = new THREE.DirectionalLight(g.sun, g.sunI);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.04;
  scene.add(sun, sun.target);
  const setShadowBox = (size: number, center = new THREE.Vector3()) => {
    sun.position.copy(center).addScaledVector(sunDir, size * 2);
    sun.target.position.copy(center);
    const c = sun.shadow.camera;
    c.left = -size; c.right = size; c.top = size; c.bottom = -size; c.near = 1; c.far = size * 5;
    c.updateProjectionMatrix();
  };

  // Materials
  const M = {
    glass: bag.add(new THREE.MeshStandardMaterial({ color: g.glass, metalness: clay ? 0 : 0.92, roughness: clay ? 0.6 : 0.12 })),
    render: bag.add(new THREE.MeshStandardMaterial({ color: g.render, roughness: 0.88 })),
    slab: bag.add(new THREE.MeshStandardMaterial({ color: g.slab, roughness: 0.8 })),
    ground: bag.add(new THREE.MeshStandardMaterial({ color: g.ground, roughness: 1 })),
    road: bag.add(new THREE.MeshStandardMaterial({ color: clay ? "#d6d3ca" : new THREE.Color(g.ground).multiplyScalar(0.55), roughness: 0.95 })),
    green: bag.add(new THREE.MeshStandardMaterial({ color: g.green, roughness: 1 })),
    trunk: bag.add(new THREE.MeshStandardMaterial({ color: clay ? g.render : "#6b5a48", roughness: 1 })),
    water: bag.add(new THREE.MeshStandardMaterial({ color: g.water, metalness: clay ? 0 : 0.7, roughness: clay ? 0.5 : 0.05 })),
    sand: bag.add(new THREE.MeshStandardMaterial({ color: clay ? g.ground : "#cdb48e", roughness: 1 })),
    glow: bag.add(new THREE.MeshBasicMaterial({ color: "#ffffff", fog: true })),
  };
  const box = bag.add(unitBox());
  const plane = bag.add(new THREE.PlaneGeometry(1, 1));

  const mesh = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.scale.set(sx, sy, sz);
    m.castShadow = true;
    m.receiveShadow = true;
    scene.add(m);
    return m;
  };

  // Instanced collectors: floor slabs, lit windows, street lamps
  const slabs: THREE.Matrix4[] = [];
  const wins: { m: THREE.Matrix4; c: THREE.Color }[] = [];
  const lamps: THREE.Matrix4[] = [];
  const bands: THREE.Matrix4[] = [];
  const tmp = new THREE.Object3D();
  const winBase = new THREE.Color(g.win);
  const cool = new THREE.Color("#dfe8ff");

  const pushWin = (x: number, y: number, z: number, ry: number, w: number, h: number, strength = 1, warm = false) => {
    tmp.position.set(x, y, z); tmp.rotation.set(0, ry, 0); tmp.scale.set(w, h, 1); tmp.updateMatrix();
    const c = (!warm && rand() < 0.12 ? cool : winBase).clone().multiplyScalar(g.winI * strength * (0.35 + rand() * 0.75));
    wins.push({ m: tmp.matrix.clone(), c });
  };

  const tower = (x: number, z: number, w: number, d: number, floors: number, fh = 3.6, podium = false, solid = false) => {
    const H = floors * fh;
    mesh(box, solid ? M.render : M.glass, x, H / 2, z, w, H, d);
    for (let i = 1; i <= floors; i++) {
      tmp.position.set(x, i * fh, z); tmp.rotation.set(0, 0, 0); tmp.scale.set(w + 0.5, 0.28, d + 0.5); tmp.updateMatrix();
      slabs.push(tmp.matrix.clone());
      if (solid && i < floors) {
        tmp.position.set(x, i * fh + fh * 0.55, z); tmp.scale.set(w + 0.12, fh * 0.48, d + 0.12); tmp.updateMatrix();
        bands.push(tmp.matrix.clone());
      }
    }
    mesh(box, M.slab, x, H + 1.4, z, w * 0.62, 2.8, d * 0.62);
    if (podium) mesh(box, M.render, x, 4.5, z, w * 1.9, 9, d * 1.7);
    if (g.winI <= 0) return H;
    const sides: [number, number, number, number, number][] = [
      // [len, ox, oz, ry, axis(0=x,1=z)]
      [w, 0, d / 2 + 0.3, 0, 0], [w, 0, -d / 2 - 0.3, Math.PI, 0],
      [d, w / 2 + 0.3, 0, Math.PI / 2, 1], [d, -w / 2 - 0.3, 0, -Math.PI / 2, 1],
    ];
    for (const [len, ox, oz, ry, axis] of sides) {
      const bays = Math.max(2, Math.floor(len / 3.2));
      const bw = len / bays;
      for (let f = podium ? 3 : 1; f < floors; f++) {
        for (let b = 0; b < bays; b++) {
          if (rand() > g.winOn) continue;
          const o = -len / 2 + (b + 0.5) * bw;
          pushWin(x + ox + (axis === 0 ? o : 0), f * fh + fh * 0.5, z + oz + (axis === 1 ? o : 0), ry, bw * 0.72, fh * 0.5);
        }
      }
    }
    return H;
  };

  const palm = (x: number, z: number, h = 7 + rand() * 4) => {
    const lean = (rand() - 0.5) * 0.25;
    const trunk = mesh(bag.add(new THREE.CylinderGeometry(0.18, 0.3, h, 6)), M.trunk, x, h / 2, z);
    trunk.rotation.z = lean;
    const top = new THREE.Vector3(x - Math.sin(lean) * h / 2, h, z);
    for (let k = 0; k < 11; k++) {
      const leaf = new THREE.Mesh(box, M.green);
      leaf.castShadow = true;
      const a = (k / 11) * Math.PI * 2 + rand() * 0.4;
      leaf.scale.set(0.55, 0.04, 4.2);
      leaf.position.set(top.x + Math.sin(a) * 1.7, top.y - 0.8, top.z + Math.cos(a) * 1.7);
      leaf.rotation.set(0, a, 0);
      leaf.rotateX(0.55 + rand() * 0.4);
      scene.add(leaf);
    }
  };

  const villa = (x: number, z: number, s = 1, pool = true) => {
    const p = 0.6 * s;
    mesh(box, M.render, x, p / 2, z, 28 * s, p, 18 * s);
    // ground floor: glass box between two solid walls
    mesh(box, M.glass, x - 1 * s, p + 1.7 * s, z, 17 * s, 3.4 * s, 9.5 * s);
    mesh(box, M.render, x - 9.8 * s, p + 1.7 * s, z, 0.6 * s, 3.4 * s, 10 * s);
    mesh(box, M.render, x + 7.8 * s, p + 1.7 * s, z - 1 * s, 0.6 * s, 3.4 * s, 8 * s);
    // cantilevered upper floor
    mesh(box, M.render, x + 3 * s, p + 3.4 * s + 1.6 * s, z - 1.2 * s, 22 * s, 3.2 * s, 9 * s);
    mesh(box, M.glass, x + 2 * s, p + 3.4 * s + 1.6 * s, z + 3.36 * s, 14 * s, 1.7 * s, 0.1);
    mesh(box, M.slab, x + 3 * s, p + 6.75 * s, z - 1.2 * s, 23.5 * s, 0.3 * s, 10.2 * s);
    if (pool) {
      mesh(box, M.slab, x - 2 * s, p + 0.05, z + 7.5 * s, 15 * s, 0.1, 5 * s);
      const w = mesh(box, M.water, x - 2 * s, p + 0.1, z + 7.5 * s, 13.6 * s, 0.1, 3.8 * s);
      w.castShadow = false;
    }
    if (g.winI > 0) {
      for (let i = 0; i < 4; i++) if (rand() < 0.75) pushWin(x - 7 * s + i * 4.2 * s, p + 1.5 * s, z + 4.8 * s, 0, 2.6 * s, 2.2 * s, 0.4, true);
      for (let i = 0; i < 3; i++) if (rand() < 0.5) pushWin(x - 3 * s + i * 4.6 * s, p + 5 * s, z + 3.45 * s, 0, 3 * s, 1.2 * s, 0.35, true);
    }
    palm(x - 14 * s, z + 6 * s);
    palm(x + 13 * s, z + 7 * s);
    if (rand() > 0.4) palm(x + 15.5 * s, z + 3 * s);
  };

  const groundPlane = (size: number, mat = M.ground, y = 0) => {
    const m = new THREE.Mesh(plane, mat);
    m.rotation.x = -Math.PI / 2;
    m.position.y = y;
    m.scale.set(size, size, 1);
    m.receiveShadow = true;
    scene.add(m);
    return m;
  };

  const camera = new THREE.PerspectiveCamera(35, 16 / 9, 1, 4000);
  const target = new THREE.Vector3();
  const a0 = rand() * Math.PI * 2;
  let move: (t: number) => void;

  if (shot.kind === "tower") {
    groundPlane(4000);
    const floors = 48 + Math.floor(rand() * 18);
    const H = tower(0, 0, 26, 26, floors, 3.6, true);
    // context: low blocks and a few far towers
    for (let i = 0; i < 26; i++) {
      const a = rand() * Math.PI * 2, r = 70 + rand() * 170;
      const x = Math.cos(a) * r, z = Math.sin(a) * r;
      if (rand() < 0.35) tower(x, z, 14 + rand() * 10, 14 + rand() * 10, 8 + Math.floor(rand() * 18));
      else mesh(box, M.render, x, 6, z, 20 + rand() * 25, 6 + rand() * 12, 20 + rand() * 25);
    }
    for (let i = 0; i < 8; i++) palm(-34 + i * 9, 30 + rand() * 4);
    setShadowBox(260);
    camera.fov = 34;
    move = (t) => {
      const a = a0 + t * 0.035;
      const r = 310;
      camera.position.set(Math.sin(a) * r, 30 + 70 * (0.5 - 0.5 * Math.cos(t * 0.05)), Math.cos(a) * r);
      target.set(0, H * 0.4, 0);
      camera.lookAt(target);
    };
  } else if (shot.kind === "villa") {
    groundPlane(4000);
    const pave = new THREE.Mesh(plane, M.slab); pave.rotation.x = -Math.PI / 2; pave.position.set(0, 0.02, 20); pave.scale.set(110, 90, 1); pave.receiveShadow = true; scene.add(pave);
    villa(0, 0, 1);
    // garden line and neighbours far back
    for (let i = 0; i < 6; i++) mesh(box, M.green, -40 + i * 16, 1, -26, 10, 2 + rand() * 2, 3);
    for (let i = 0; i < 5; i++) mesh(box, M.render, -150 + i * 70 + rand() * 20, 4, -120 - rand() * 60, 30, 8 + rand() * 6, 18);
    setShadowBox(60);
    camera.fov = 38;
    move = (t) => {
      const x = 18 * Math.sin(a0 + t * 0.045);
      camera.position.set(x, 5.5 + Math.sin(t * 0.07) * 0.8, 38);
      target.set(x * 0.2, 3.2, 0);
      camera.lookAt(target);
    };
  } else if (shot.kind === "city") {
    groundPlane(5000);
    const N = 5, gap = 48;
    for (let i = -N; i <= N; i++) {
      for (let j = -N; j <= N; j++) {
        const dist = Math.hypot(i, j) / N;
        const floors = Math.max(3, Math.floor(Math.pow(Math.max(0, 1 - dist), 1.6) * 60 * (0.35 + rand() * 0.9) + rand() * 5));
        const x = i * gap + (rand() - 0.5) * 6, z = j * gap + (rand() - 0.5) * 6;
        if (i === 0 && j === 0) tower(0, 0, 22, 22, 82);
        else tower(x, z, 14 + rand() * 12, 14 + rand() * 12, floors);
      }
    }
    for (let k = -N; k <= N + 1; k++) {
      const off = (k - 0.5) * gap;
      const r1 = new THREE.Mesh(plane, M.road); r1.rotation.x = -Math.PI / 2; r1.position.set(off, 0.05, 0); r1.scale.set(9, gap * (2 * N + 2), 1); r1.receiveShadow = true; scene.add(r1);
      const r2 = r1.clone(); r2.rotation.z = Math.PI / 2; r2.position.set(0, 0.05, off); scene.add(r2);
      if (g.lamps) for (let s = -N; s <= N; s++) {
        for (const [lx, lz] of [[off + 3.5, s * gap + 12], [s * gap + 12, off + 3.5]]) {
          tmp.position.set(lx, 0.6, lz); tmp.rotation.set(0, 0, 0); tmp.scale.set(1.2, 1.2, 1.2); tmp.updateMatrix(); lamps.push(tmp.matrix.clone());
        }
      }
    }
    setShadowBox(340);
    camera.fov = 32;
    move = (t) => {
      const a = a0 + t * 0.022;
      camera.position.set(Math.sin(a) * 440, 200 + Math.sin(t * 0.04) * 20, Math.cos(a) * 440);
      target.set(0, 70, 0);
      camera.lookAt(target);
    };
  } else {
    // resort: hotel block behind a beach of villas, camera drifts over the water
    groundPlane(5000);
    groundPlane(5000, M.water, 0.02).position.z = 2540;
    const beach = new THREE.Mesh(plane, M.sand); beach.rotation.x = -Math.PI / 2; beach.position.set(0, 0.04, 30); beach.scale.set(5000, 40, 1); beach.receiveShadow = true; scene.add(beach);
    tower(0, -70, 110, 22, 11, 3.6, false, true);
    tower(-90, -60, 34, 22, 7, 3.6, false, true);
    tower(90, -60, 34, 22, 7, 3.6, false, true);
    for (let i = -2; i <= 2; i++) villa(i * 34, -8, 0.7, true);
    for (let i = 0; i < 16; i++) palm(-150 + i * 20 + rand() * 6, 18 + rand() * 10);
    setShadowBox(180);
    camera.fov = 36;
    move = (t) => {
      const x = 55 * Math.sin(a0 + t * 0.04);
      camera.position.set(x, 7 + Math.sin(t * 0.09) * 1.2, 120);
      target.set(x * 0.35, 12, -20);
      camera.lookAt(target);
    };
  }

  // Build instanced layers
  if (slabs.length) {
    const im = new THREE.InstancedMesh(box, M.slab, slabs.length);
    slabs.forEach((m, i) => im.setMatrixAt(i, m));
    im.castShadow = true; im.receiveShadow = true;
    scene.add(im);
    bag.add(im);
  }
  if (bands.length) {
    const im = new THREE.InstancedMesh(box, M.glass, bands.length);
    bands.forEach((m, i) => im.setMatrixAt(i, m));
    im.receiveShadow = true;
    scene.add(im);
    bag.add(im);
  }
  if (wins.length) {
    const im = new THREE.InstancedMesh(plane, M.glow, wins.length);
    wins.forEach((w, i) => { im.setMatrixAt(i, w.m); im.setColorAt(i, w.c); });
    scene.add(im);
    bag.add(im);
  }
  if (lamps.length) {
    const lampMat = bag.add(new THREE.MeshBasicMaterial({ color: new THREE.Color(g.win).multiplyScalar(2.2) }));
    const im = new THREE.InstancedMesh(bag.add(new THREE.SphereGeometry(0.5, 6, 4)), lampMat, lamps.length);
    lamps.forEach((m, i) => im.setMatrixAt(i, m));
    scene.add(im);
    bag.add(im);
  }

  return {
    scene, camera, exposure: g.exposure,
    update: (t) => move(t),
    dispose: () => bag.dispose(),
  };
}

export type FilmOptions = {
  shots: Shot[];
  /** seconds per shot when there is more than one */
  cycle?: number;
  /** playback speed of the camera move */
  speed?: number;
  /** start time in seconds (keeps two films in sync, e.g. before/after) */
  start?: number;
  /** render one frame only */
  still?: boolean;
  onShot?: (i: number) => void;
  onReady?: () => void;
};

/** Mounts a film into a container. Returns a cleanup function. */
export function mountArchFilm(container: HTMLElement, opts: FilmOptions) {
  const { shots, cycle = 6, speed = 1, start = 0, still = false, onShot, onReady } = opts;
  const canvas = document.createElement("canvas");
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
  canvas.setAttribute("aria-hidden", "true");
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance", preserveDrawingBuffer: still });
  } catch {
    return () => {};
  }
  container.appendChild(canvas);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const narrow = window.innerWidth < 768;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, narrow ? 1.25 : 1.5));

  const built: (Built | undefined)[] = [];
  const get = (i: number) => (built[i] ??= buildShot(shots[i], renderer));

  let idx = 0;
  let t = start;
  let shotTime = 0;
  let last = performance.now();
  let raf = 0;
  let visible = false;
  let disposed = false;
  let ready = false;

  const resize = () => {
    const w = container.clientWidth || 1, h = container.clientHeight || 1;
    renderer.setSize(w, h, false);
    built.forEach((b) => { if (b) { b.camera.aspect = w / h; b.camera.updateProjectionMatrix(); } });
  };

  const draw = () => {
    const b = get(idx);
    if (b.camera.aspect !== canvas.width / canvas.height) { b.camera.aspect = canvas.width / canvas.height; b.camera.updateProjectionMatrix(); }
    renderer.toneMappingExposure = b.exposure;
    b.update(t);
    renderer.render(b.scene, b.camera);
    if (!ready) { ready = true; onReady?.(); }
  };

  const loop = (now: number) => {
    raf = 0;
    if (disposed) return;
    const real = (now - last) / 1000;
    last = now;
    t += Math.min(real, 0.25) * speed;
    shotTime += Math.min(real, 1);
    if (shots.length > 1 && shotTime >= cycle) {
      idx = (idx + 1) % shots.length;
      shotTime = 0;
      onShot?.(idx);
      // pre-build the shot after this one while this one plays
      const next = (idx + 1) % shots.length;
      if (!built[next]) setTimeout(() => { if (!disposed) { const nb = get(next); renderer.compile(nb.scene, nb.camera); } }, 400);
    }
    draw();
    if (visible && !document.hidden) raf = requestAnimationFrame(loop);
  };
  const play = () => { if (!raf && !still && !disposed) { last = performance.now(); raf = requestAnimationFrame(loop); } };

  resize();
  draw();
  if (shots.length > 1 && !still) setTimeout(() => { if (!disposed) get(1); }, 600);

  const ro = new ResizeObserver(() => { resize(); if (still || !visible) draw(); });
  ro.observe(container);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) play(); }, { rootMargin: "100px" });
  io.observe(container);
  const onVis = () => { if (!document.hidden && visible) play(); };
  document.addEventListener("visibilitychange", onVis);

  return () => {
    disposed = true;
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    document.removeEventListener("visibilitychange", onVis);
    built.forEach((b) => b?.dispose());
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
  };
}
