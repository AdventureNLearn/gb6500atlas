import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import type { CameraPreset, HangarFrame } from "./facts";
import { getFact } from "./facts";

const CREAM = "#efeae0";
const INK = "#1b2430";
const TEAL = "#1f4e5f";
const CARD = "#fffcf6";
const WASH = "#d7e4e8";
const HULLC = "#d7cbb8";
const WARN = "#6b4f2a";
const SLATE = "#3a4652";
const BONE = "#e7e1d4";

type Kind = "box" | "cyl" | "sphere" | "canoe" | "nacelle" | "wing" | "tail";

type Solid = {
  factId: string;
  label: string;
  kind: Kind;
  size: [number, number, number];
  at: [number, number, number];
  explode: [number, number, number];
  color: string;
  edges?: boolean;
  conversion?: boolean;
  rot?: [number, number, number];
  anchor?: [number, number, number];
};

// Published exterior, meters. 1 unit = 3.03 m so overall length is 10 units, nose at x=-5.
const M = 3.03;
const HEIGHT_M = 25.5 * 0.3048;
const HALF_SPAN_M = (94 * 0.3048) / 2;
const CABIN_END_M = 5.7 + 13.18;

function xOf(metersFromNose: number): number {
  return -5 + metersFromNose / M;
}

type Section = { x: number; y: number; rz: number; ryUp: number; ryDn: number };

const LOFT: { m: number; rz: number; up: number; dn: number; y: number }[] = [
  { m: 0, rz: 0.045, up: 0.04, dn: 0.03, y: 0.84 },
  { m: 0.85, rz: 0.2, up: 0.19, dn: 0.14, y: 0.8 },
  { m: 2.15, rz: 0.33, up: 0.34, dn: 0.25, y: 0.76 },
  { m: 4.1, rz: 0.41, up: 0.4, dn: 0.32, y: 0.745 },
  { m: 6.4, rz: 0.446, up: 0.42, dn: 0.35, y: 0.74 },
  { m: 19.6, rz: 0.446, up: 0.42, dn: 0.35, y: 0.74 },
  { m: 22.4, rz: 0.39, up: 0.38, dn: 0.32, y: 0.8 },
  { m: 25.2, rz: 0.27, up: 0.29, dn: 0.22, y: 0.96 },
  { m: 27.6, rz: 0.13, up: 0.16, dn: 0.1, y: 1.14 },
  { m: 29.2, rz: 0.045, up: 0.07, dn: 0.035, y: 1.28 },
  { m: 30.3, rz: 0.008, up: 0.012, dn: 0.006, y: 1.38 },
];

function section(metersFromNose: number): Section {
  let i = 1;
  while (i < LOFT.length - 1 && LOFT[i].m < metersFromNose) i += 1;
  const a = LOFT[i - 1];
  const b = LOFT[i];
  const t = Math.min(1, Math.max(0, (metersFromNose - a.m) / (b.m - a.m)));
  const k = t * t * (3 - 2 * t);
  const mix = (p: number, q: number) => p + (q - p) * k;
  return {
    x: xOf(metersFromNose),
    y: mix(a.y, b.y),
    rz: mix(a.rz, b.rz),
    ryUp: mix(a.up, b.up),
    ryDn: mix(a.dn, b.dn),
  };
}

function nacelleGeometry(radius: number, length: number): THREE.BufferGeometry {
  const y0 = -length / 2;
  const pts = [
    new THREE.Vector2(radius * 0.72, y0),
    new THREE.Vector2(radius * 1.04, y0 + length * 0.035),
    new THREE.Vector2(radius, y0 + length * 0.12),
    new THREE.Vector2(radius * 0.97, y0 + length * 0.5),
    new THREE.Vector2(radius * 0.84, y0 + length * 0.78),
    new THREE.Vector2(radius * 0.6, y0 + length),
  ];
  return new THREE.LatheGeometry(pts, 24);
}

function bellyY(metersFromNose: number): number {
  const s = section(metersFromNose);
  return s.y - s.ryDn;
}

function naca(u: number, thick: number): number {
  const uu = Math.min(0.999, Math.max(0.001, u));
  return (
    5 *
    thick *
    (0.2969 * Math.sqrt(uu) - 0.126 * uu - 0.3516 * uu * uu + 0.2843 * uu ** 3 - 0.1015 * uu ** 4)
  );
}

function pushSurface(
  pos: number[],
  idx: number[],
  span: number,
  chord: number,
  sample: (f: number, uc: number) => { x: number; y: number; z: number; yt: number; sign: number },
): void {
  const base = pos.length / 3;
  const row = (chord + 1) * 2;
  let sign = 1;
  for (let i = 0; i <= span; i += 1) {
    for (let j = 0; j <= chord; j += 1) {
      const uc = 0.5 - 0.5 * Math.cos((j / chord) * Math.PI);
      const p = sample(i / span, uc);
      sign = p.sign;
      pos.push(p.x, p.y + p.yt, p.z);
      pos.push(p.x, p.y - p.yt * 0.88, p.z);
    }
  }
  for (let i = 0; i < span; i += 1) {
    for (let j = 0; j < chord; j += 1) {
      const a = base + i * row + j * 2;
      const b = a + row;
      if (sign > 0) {
        idx.push(a, a + 2, b, a + 2, b + 2, b);
        idx.push(a + 1, b + 1, a + 3, a + 3, b + 1, b + 3);
      } else {
        idx.push(a, b, a + 2, a + 2, b, b + 2);
        idx.push(a + 1, a + 3, b + 1, a + 3, b + 3, b + 1);
      }
    }
  }
}

function fuselageGeometry(): THREE.BufferGeometry {
  const samples = 72;
  const segs = 32;
  const n = 2.2;
  const stations: Section[] = [];
  for (let i = 0; i <= samples; i += 1) stations.push(section((30.3 * i) / samples));
  const pos: number[] = [];
  const idx: number[] = [];
  for (const st of stations) {
    for (let i = 0; i < segs; i += 1) {
      const a = (i / segs) * Math.PI * 2;
      const c = Math.cos(a);
      const s = Math.sin(a);
      const ez = Math.sign(c) * Math.abs(c) ** (2 / n);
      const ey = Math.sign(s) * Math.abs(s) ** (2 / n);
      const ry = s >= 0 ? st.ryUp : st.ryDn;
      pos.push(st.x, st.y + ey * ry, ez * st.rz);
    }
  }
  for (let s = 0; s < samples; s += 1) {
    for (let i = 0; i < segs; i += 1) {
      const i2 = (i + 1) % segs;
      const a = s * segs + i;
      const b = s * segs + i2;
      const c = (s + 1) * segs + i;
      const d = (s + 1) * segs + i2;
      idx.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(pos), 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function wingGeometry(): THREE.BufferGeometry {
  const pos: number[] = [];
  const idx: number[] = [];
  const rootLe = 12.4;
  const rootChord = 5.15;
  const tipChord = 1.35;
  const sweep = 9.8;
  const half = HALF_SPAN_M / M;
  const yRoot = 0.5;
  for (const side of [1, -1]) {
    pushSurface(pos, idx, 18, 12, (f, uc) => {
      let zf: number;
      let lift = 0;
      if (f <= 0.84) zf = f / 0.84;
      else {
        const w = (f - 0.84) / 0.16;
        const bend = w * w * (3 - 2 * w);
        zf = 1 - bend * 0.03;
        lift = bend * 0.62;
      }
      const spanFrac = Math.min(f, 0.84) / 0.84;
      const chord = (rootChord + (tipChord - rootChord) * spanFrac) / M;
      const le = xOf(rootLe + sweep * spanFrac + (f > 0.84 ? ((f - 0.84) / 0.16) * 0.45 : 0));
      const thick = 0.16 - 0.05 * spanFrac;
      return {
        x: le + uc * chord,
        y: yRoot + 0.36 * spanFrac + lift,
        z: side * (0.12 + (half - 0.12) * zf),
        yt: naca(uc, thick) * chord,
        sign: side,
      };
    });
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(pos), 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function tailGeometry(): THREE.BufferGeometry {
  const pos: number[] = [];
  const idx: number[] = [];
  const root = section(23.6);
  const y0 = root.y + root.ryUp * 0.35;
  const y1 = HEIGHT_M / M - 0.04;
  const spanN = 10;
  const chordN = 8;
  const base = pos.length / 3;
  const row = (chordN + 1) * 2;
  for (let i = 0; i <= spanN; i += 1) {
    const f = i / spanN;
    const y = y0 + (y1 - y0) * f;
    const chord = (4.15 + (2.15 - 4.15) * f) / M;
    const le = xOf(22.9 + 2.35 * f);
    const thick = 0.12 - 0.035 * f;
    for (let j = 0; j <= chordN; j += 1) {
      const uc = 0.5 - 0.5 * Math.cos((j / chordN) * Math.PI);
      const zt = naca(uc, thick) * chord;
      const x = le + uc * chord;
      pos.push(x, y, zt);
      pos.push(x, y, -zt);
    }
  }
  for (let i = 0; i < spanN; i += 1) {
    for (let j = 0; j < chordN; j += 1) {
      const a = base + i * row + j * 2;
      const b = a + row;
      idx.push(a, a + 2, b, a + 2, b + 2, b);
      idx.push(a + 1, b + 1, a + 3, a + 3, b + 1, b + 3);
    }
  }
  const tip = y1;
  for (const side of [1, -1]) {
    pushSurface(pos, idx, 8, 8, (f, uc) => {
      const chord = (2.55 + (1.25 - 2.55) * f) / M;
      const le = xOf(25.9 + 1.15 * f);
      return {
        x: le + uc * chord,
        y: tip + 0.015 * f,
        z: side * ((5.6 / M) * f),
        yt: naca(uc, 0.09) * chord,
        sign: side,
      };
    });
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(pos), 3));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function gearPair(meters: number, z: number, wheelR: number, wheelW: number, drop: number): Solid[] {
  const axleY = wheelR;
  const top = Math.max(bellyY(meters) - 0.02, axleY + 0.12);
  const strutH = top - axleY;
  const strutY = (top + axleY) / 2;
  const side = Math.sign(z) || 1;
  return [
    {
      factId: "gear",
      label: "",
      kind: "box",
      size: [0.06, strutH, 0.05],
      at: [xOf(meters), strutY, z],
      explode: [0, -drop, side * 0.08],
      color: "#2c3540",
    },
    {
      factId: "gear",
      label: "",
      kind: "cyl",
      size: [wheelR, wheelW, 0],
      at: [xOf(meters), axleY, z + side * 0.07],
      explode: [0, -drop, side * 0.08],
      color: "#1b2126",
      rot: [Math.PI / 2, 0, 0],
    },
    {
      factId: "gear",
      label: "",
      kind: "cyl",
      size: [wheelR, wheelW, 0],
      at: [xOf(meters), axleY, z - side * 0.07],
      explode: [0, -drop, side * 0.08],
      color: "#1b2126",
      rot: [Math.PI / 2, 0, 0],
    },
  ];
}

function cabinParts(): Solid[] {
  const floor = 0.56;
  const mid = 0.82;
  const lavM = CABIN_END_M - 0.55;
  const engM = 23.9;
  const eng = section(engM);
  const nacR = 0.68 / M;
  const nacL = 3.45 / M;
  const nacZ = eng.rz * 0.72 + nacR * 0.55;
  const noseM = 4.45;
  const noseR = 0.125;
  const noseTop = bellyY(noseM);
  const noseH = Math.max(0.12, noseTop - noseR);
  return [
    {
      factId: "deck",
      label: "Cockpit",
      kind: "box",
      size: [0.42, 0.28, 0.36],
      at: [xOf(3.35), section(3.35).y + 0.04, 0],
      explode: [-0.15, 0.55, 0],
      color: WASH,
      edges: true,
    },
    {
      factId: "wing",
      label: "Wing",
      kind: "wing",
      size: [0, 0, 0],
      at: [0, 0, 0],
      explode: [0, -0.55, 0],
      color: "#5e6a66",
      anchor: [xOf(16.4), 0.72, 2.35],
    },
    {
      factId: "tail",
      label: "Tail",
      kind: "tail",
      size: [0, 0, 0],
      at: [0, 0, 0],
      explode: [0.2, 0.42, 0],
      color: "#6a6256",
      anchor: [xOf(27.1), 2.05, 0],
    },
    {
      factId: "engine",
      label: "Engine",
      kind: "nacelle",
      size: [nacR, nacL, 0],
      at: [xOf(engM), eng.y - 0.03, nacZ],
      explode: [0.12, 0, 0.62],
      color: SLATE,
    },
    {
      factId: "engine",
      label: "Engine",
      kind: "nacelle",
      size: [nacR, nacL, 0],
      at: [xOf(engM), eng.y - 0.03, -nacZ],
      explode: [0.12, 0, -0.62],
      color: SLATE,
    },
    {
      factId: "gear",
      label: "Gear",
      kind: "box",
      size: [0.05, noseH, 0.045],
      at: [xOf(noseM), noseR + noseH / 2, 0],
      explode: [0, -0.7, 0],
      color: "#2c3540",
    },
    {
      factId: "gear",
      label: "",
      kind: "cyl",
      size: [noseR, 0.07, 0],
      at: [xOf(noseM), noseR, 0],
      explode: [0, -0.7, 0],
      color: "#1b2126",
      rot: [Math.PI / 2, 0, 0],
    },
    ...gearPair(16.7, 1.05, 0.17, 0.07, 0.7),
    ...gearPair(16.7, -1.05, 0.17, 0.07, 0.7),
    {
      factId: "suite",
      label: "Bedroom",
      kind: "box",
      size: [0.72, 0.52, 0.7],
      at: [xOf(CABIN_END_M - 2.55), mid, 0],
      explode: [0, 0.9, 0],
      color: WASH,
      edges: true,
    },
    {
      factId: "bulkhead",
      label: "Wall",
      kind: "box",
      size: [0.03, 0.56, 0.74],
      at: [xOf(CABIN_END_M - 1.55), mid, 0],
      explode: [-0.05, 0.72, 0],
      color: BONE,
      edges: true,
    },
    {
      factId: "lav",
      label: "Lavatory",
      kind: "box",
      size: [0.5, 0.52, 0.46],
      at: [xOf(lavM), mid, 0.12],
      explode: [0, 1.05, 0.12],
      color: "#9cb8c0",
      edges: true,
    },
    {
      factId: "wardrobe",
      label: "Wardrobe",
      kind: "box",
      size: [0.28, 0.48, 0.2],
      at: [xOf(lavM), mid, -0.28],
      explode: [0, 1.12, -0.48],
      color: BONE,
      edges: true,
    },
    {
      factId: "bulkhead",
      label: "Wall",
      kind: "box",
      size: [0.03, 0.54, 0.7],
      at: [xOf(CABIN_END_M + 0.2), mid - 0.02, 0],
      explode: [0.06, 0.78, 0],
      color: BONE,
      edges: true,
    },
    {
      factId: "bags",
      label: "Baggage",
      kind: "box",
      size: [0.58, 0.42, 0.5],
      at: [xOf(CABIN_END_M + 1.25), mid - 0.02, 0],
      explode: [0.2, 0.95, 0],
      color: CARD,
      edges: true,
    },
    {
      factId: "tank",
      label: "Waste tank",
      kind: "cyl",
      size: [0.1, 0.48, 0],
      at: [xOf(lavM), floor - 0.16, 0.04],
      explode: [0, -0.72, 0],
      color: WARN,
      rot: [0, 0, Math.PI / 2],
    },
    {
      factId: "vacuum",
      label: "Vacuum",
      kind: "cyl",
      size: [0.065, 0.16, 0],
      at: [xOf(lavM + 0.45), floor - 0.12, 0.22],
      explode: [0.08, -0.62, 0.38],
      color: SLATE,
      rot: [0, 0, Math.PI / 2],
    },
    {
      factId: "panel",
      label: "Waste door",
      kind: "box",
      size: [0.16, 0.08, 0.02],
      at: [xOf(lavM + 0.1), bellyY(lavM) + 0.07, section(lavM).rz * 0.78],
      explode: [0, -0.88, 0.42],
      color: TEAL,
    },
    {
      factId: "mast",
      label: "Drain",
      kind: "cyl",
      size: [0.035, 0.28, 0],
      at: [xOf(11.6), bellyY(11.6) - 0.14, 0.04],
      explode: [0, -0.75, 0.08],
      color: INK,
    },
    {
      factId: "mast",
      label: "Drain",
      kind: "cyl",
      size: [0.035, 0.26, 0],
      at: [xOf(lavM + 0.15), bellyY(lavM + 0.15) - 0.13, -0.06],
      explode: [0.06, -0.8, -0.1],
      color: INK,
    },
    {
      factId: "apu",
      label: "Tail power",
      kind: "cyl",
      size: [0.07, 0.32, 0],
      at: [xOf(27.15), section(27.15).y, 0],
      explode: [0.85, 0.08, 0],
      color: SLATE,
      rot: [0, 0, -Math.PI / 2],
    },
    {
      factId: "canoe",
      label: "Fairing",
      kind: "canoe",
      size: [0.95, 0.1, 0.42],
      at: [xOf(lavM), bellyY(lavM) - 0.06, 0],
      explode: [0, -0.78, 0],
      color: TEAL,
      conversion: true,
    },
  ];
}

const PRESET: Record<CameraPreset, { pos: [number, number, number]; target: [number, number, number] }> = {
  orbit: { pos: [8.4, 6.2, 10.4], target: [0.05, 0.7, 0] },
  side: { pos: [0.15, 1.45, 16.2], target: [0.15, 0.95, 0] },
  under: { pos: [xOf(18.2), -3.45, 0.28], target: [xOf(18.2), 0.42, 0] },
};

// Screen direction of each callout. 0 is right, -90 is up, 90 is down.
// Nearby parts get different directions so the names do not stack.
const CALLOUT_DEG: Record<string, number> = {
  deck: -140,
  wing: -35,
  tail: -70,
  engine: -25,
  gear: 155,
  suite: -105,
  bulkhead: -125,
  lav: -60,
  wardrobe: 180,
  bags: -15,
  tank: 110,
  vacuum: 70,
  panel: 30,
  mast: 150,
  apu: 50,
  canoe: 125,
};


type PartMesh = THREE.Mesh & {
  userData: {
    factId: string;
    home: THREE.Vector3;
    explode: THREE.Vector3;
    anchor: THREE.Vector3;
    conversion: boolean;
    baseOpacity: number;
    labelLift: number;
    label?: THREE.Sprite;
  };
};

function makeSprite(text: string, open: boolean): THREE.Sprite {
  const h = 64;
  const padX = 22;
  const scratch = document.createElement("canvas");
  const probe = scratch.getContext("2d");
  if (!probe) throw new Error("label canvas failed");
  let fontPx = 32;
  probe.font = `600 ${fontPx}px sans-serif`;
  let textW = Math.ceil(probe.measureText(text).width);
  while (textW + padX * 2 > 420 && fontPx > 18) {
    fontPx -= 2;
    probe.font = `600 ${fontPx}px sans-serif`;
    textW = Math.ceil(probe.measureText(text).width);
  }
  const w = Math.max(108, textW + padX * 2);
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("label canvas failed");
  g.fillStyle = "rgba(255,252,246,0.96)";
  g.fillRect(0, 0, w, h);
  g.strokeStyle = open ? "#1e4d3a" : "#6b4f2a";
  g.lineWidth = 5;
  g.strokeRect(3, 3, w - 6, h - 6);
  g.fillStyle = "#1b2430";
  g.font = `600 ${fontPx}px sans-serif`;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.fillText(text, w / 2, h / 2 + 1);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const sprite = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      depthTest: false,
      depthWrite: false,
    }),
  );
  const worldH = 0.24;
  sprite.scale.set(worldH * (w / h), worldH, 1);
  sprite.userData.aspect = w / h;
  sprite.center.set(0.5, 0.5);
  sprite.renderOrder = 8;
  sprite.frustumCulled = false;
  sprite.raycast = () => undefined;
  return sprite;
}

function markBox(
  track: <T extends { dispose: () => void }>(item: T) => T,
  material: THREE.Material,
  size: [number, number, number],
  at: [number, number, number],
): THREE.Mesh {
  const mesh = new THREE.Mesh(track(new THREE.BoxGeometry(size[0], size[1], size[2])), material);
  mesh.position.set(at[0], at[1], at[2]);
  mesh.raycast = () => undefined;
  return mesh;
}

function shadowDisc(track: <T extends { dispose: () => void }>(item: T) => T): THREE.Mesh {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 128;
  const g = canvas.getContext("2d");
  if (!g) throw new Error("shadow canvas failed");
  const grd = g.createRadialGradient(64, 64, 10, 64, 64, 62);
  grd.addColorStop(0, "rgba(27,36,48,0.26)");
  grd.addColorStop(1, "rgba(27,36,48,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  const tex = track(new THREE.CanvasTexture(canvas));
  const mesh = new THREE.Mesh(
    track(new THREE.PlaneGeometry(16, 7.4)),
    track(new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false })),
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(0.2, -0.02, 0);
  mesh.raycast = () => undefined;
  return mesh;
}

export function mountHangar(canvas: HTMLCanvasElement, getFrame: () => HangarFrame): { stop: () => void } {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(CREAM, 1);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(CREAM);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.06, 160);
  const start = PRESET.orbit;
  camera.position.set(start.pos[0], start.pos[1], start.pos[2]);

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.target.set(start.target[0], start.target[1], start.target[2]);
  controls.minDistance = 1.5;
  controls.maxDistance = 36;
  controls.maxPolarAngle = Math.PI * 0.98;
  controls.minPolarAngle = 0.02;

  scene.add(new THREE.HemisphereLight("#ffffff", "#8a8070", 1.15));
  const dir = new THREE.DirectionalLight("#ffffff", 0.85);
  dir.position.set(6, 10, 8);
  scene.add(dir);
  const fill = new THREE.DirectionalLight("#fff6ea", 0.32);
  fill.position.set(-7, 3, -5);
  scene.add(fill);
  const belly = new THREE.DirectionalLight("#efeae0", 0.34);
  belly.position.set(1, -7, 2);
  scene.add(belly);

  const root = new THREE.Group();
  scene.add(root);

  const trash: { dispose: () => void }[] = [];
  const track = <T extends { dispose: () => void }>(item: T): T => {
    trash.push(item);
    return item;
  };

  scene.add(shadowDisc(track));

  const hullMat = track(
    new THREE.MeshStandardMaterial({
      color: HULLC,
      transparent: true,
      opacity: 0.3,
      roughness: 0.55,
      metalness: 0.04,
      depthWrite: false,
      side: THREE.DoubleSide,
    }),
  );
  const hull = new THREE.Mesh(track(fuselageGeometry()), hullMat);
  hull.userData.factId = "hull";
  root.add(hull);

  const edgeMat = track(new THREE.LineBasicMaterial({ color: TEAL, transparent: true, opacity: 0.28 }));
  const monumentEdge = track(new THREE.LineBasicMaterial({ color: TEAL }));
  const ringMat = edgeMat;
  for (const meters of [2.2, 6.8, 12.2, 17.4, 21.6, 25.8]) {
    const st = section(meters);
    const pts: THREE.Vector3[] = [];
    const segs = 40;
    const n = 2.2;
    for (let i = 0; i <= segs; i += 1) {
      const a = (i / segs) * Math.PI * 2;
      const c = Math.cos(a);
      const s = Math.sin(a);
      const ez = Math.sign(c) * Math.abs(c) ** (2 / n);
      const ey = Math.sign(s) * Math.abs(s) ** (2 / n);
      const ry = s >= 0 ? st.ryUp : st.ryDn;
      pts.push(new THREE.Vector3(st.x, st.y + ey * ry, ez * st.rz));
    }
    const ring = new THREE.Line(track(new THREE.BufferGeometry().setFromPoints(pts)), ringMat);
    ring.raycast = () => undefined;
    root.add(ring);
  }
  const parts: PartMesh[] = [];
  const windows: THREE.Mesh[] = [];

  const paneGeo = track(new THREE.SphereGeometry(0.05, 10, 8));
  const glass = track(
    new THREE.MeshStandardMaterial({
      color: "#1c2a32",
      roughness: 0.22,
      metalness: 0.12,
      transparent: true,
      opacity: 0.92,
    }),
  );
  for (let meters = 7.5; meters <= 16.7; meters += 0.78) {
    const st = section(meters);
    for (const side of [1, -1]) {
      const pane = new THREE.Mesh(paneGeo, glass);
      pane.scale.set(1.15, 0.72, 0.38);
      pane.position.set(st.x, st.y + 0.04, side * (st.rz + 0.008));
      pane.userData.factId = "hull";
      pane.raycast = () => undefined;
      root.add(pane);
    }
  }
  const windGeo = track(new THREE.BoxGeometry(0.34, 0.2, 0.22));
  for (const side of [1, -1]) {
    const wind = new THREE.Mesh(windGeo, glass);
    const st = section(2.65);
    wind.position.set(st.x, st.y + 0.16, side * 0.1);
    wind.rotation.y = side * 0.55;
    wind.rotation.z = -0.35;
    wind.userData.factId = "deck";
    root.add(wind);
    windows.push(wind);
  }

  const labeled = new Set<string>();
  type CalloutTag = {
    sprite: THREE.Sprite;
    mesh: PartMesh | null;
    fixed: THREE.Vector3 | null;
    angle: number;
    aspect: number;
  };
  const callouts: CalloutTag[] = [];
  function addCallout(
    sprite: THREE.Sprite,
    mesh: PartMesh | null,
    fixed: [number, number, number] | null,
    deg: number,
  ) {
    const aspect = typeof sprite.userData.aspect === "number" ? sprite.userData.aspect : 3;
    callouts.push({
      sprite,
      mesh,
      fixed: fixed ? new THREE.Vector3(fixed[0], fixed[1], fixed[2]) : null,
      angle: (deg * Math.PI) / 180,
      aspect,
    });
  }
  for (const spec of cabinParts()) {
    let geo: THREE.BufferGeometry;
    if (spec.kind === "wing") geo = wingGeometry();
    else if (spec.kind === "tail") geo = tailGeometry();
    else if (spec.kind === "nacelle") geo = nacelleGeometry(spec.size[0], spec.size[1]);
    else if (spec.kind === "cyl") geo = new THREE.CylinderGeometry(spec.size[0], spec.size[0], spec.size[1], 16);
    else if (spec.kind === "sphere" || spec.kind === "canoe") geo = new THREE.SphereGeometry(1, 24, 16);
    else geo = new THREE.BoxGeometry(spec.size[0], spec.size[1], spec.size[2]);
    track(geo);
    const opacity = spec.conversion ? 0.38 : 1;
    const mat = track(
      new THREE.MeshStandardMaterial({
        color: spec.color,
        roughness: 0.72,
        metalness: 0,
        transparent: spec.conversion === true,
        opacity,
        depthWrite: spec.conversion !== true,
      }),
    );
    const mesh = new THREE.Mesh(geo, mat) as unknown as PartMesh;
    mesh.position.set(spec.at[0], spec.at[1], spec.at[2]);
    if (spec.kind === "sphere" || spec.kind === "canoe") {
      mesh.scale.set(spec.size[0] / 2, spec.size[1] / 2, spec.size[2] / 2);
    }
    if (spec.kind === "wing") {
      const fairing = new THREE.Mesh(track(new THREE.SphereGeometry(1, 18, 12)), mat);
      fairing.scale.set(0.95, 0.11, 0.38);
      fairing.position.set(xOf(15.2), 0.36, 0);
      fairing.raycast = () => undefined;
      mesh.add(fairing);
      const mark = track(
        new THREE.MeshStandardMaterial({ color: "#3e4744", roughness: 0.55, metalness: 0.05 }),
      );
      for (const side of [1, -1]) {
        mesh.add(markBox(track, mark, [0.42, 0.02, 1.35], [xOf(16.9), 0.52, side * 1.15]));
        mesh.add(markBox(track, mark, [0.28, 0.018, 0.85], [xOf(21.4), 0.78, side * 3.35]));
      }
    }
    if (spec.factId === "tail") {
      const mark = track(new THREE.MeshStandardMaterial({ color: "#3e4744", roughness: 0.55 }));
      mesh.add(markBox(track, mark, [0.08, 0.7, 0.02], [xOf(26.7), 1.7, 0]));
    }
    if (spec.factId === "lav") {
      const door = new THREE.Mesh(
        track(new THREE.BoxGeometry(0.02, 0.32, 0.22)),
        track(new THREE.MeshStandardMaterial({ color: "#7f9aa3", roughness: 0.7 })),
      );
      door.position.set(-0.24, -0.02, 0);
      door.raycast = () => undefined;
      mesh.add(door);
    }
    if (spec.factId === "panel") {
      const hinge = new THREE.Mesh(
        track(new THREE.BoxGeometry(0.16, 0.015, 0.03)),
        track(new THREE.MeshStandardMaterial({ color: "#163844", roughness: 0.5 })),
      );
      hinge.position.set(0, 0.04, 0);
      hinge.raycast = () => undefined;
      mesh.add(hinge);
    }
    if (spec.factId === "apu") {
      const exhaust = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.035, 0.05, 0.12, 12)),
        track(new THREE.MeshStandardMaterial({ color: "#1b2126", roughness: 0.45 })),
      );
      exhaust.position.set(0, 0.2, 0);
      exhaust.raycast = () => undefined;
      mesh.add(exhaust);
    }
    if (spec.rot) mesh.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
    if (spec.kind === "nacelle") {
      mesh.rotation.z = -Math.PI / 2;
      const radius = spec.size[0];
      const length = spec.size[1];
      const lip = new THREE.Mesh(
        track(new THREE.TorusGeometry(radius * 0.9, radius * 0.16, 8, 18)),
        track(new THREE.MeshStandardMaterial({ color: "#2c363e", roughness: 0.4, metalness: 0.2 })),
      );
      lip.rotation.x = Math.PI / 2;
      lip.position.set(0, -length / 2 + 0.02, 0);
      lip.raycast = () => undefined;
      mesh.add(lip);
      const intake = new THREE.Mesh(
        track(new THREE.CircleGeometry(radius * 0.68, 18)),
        track(new THREE.MeshBasicMaterial({ color: "#12171b" })),
      );
      intake.rotation.x = Math.PI / 2;
      intake.position.set(0, -length / 2 + 0.05, 0);
      intake.raycast = () => undefined;
      mesh.add(intake);
      const nozzle = new THREE.Mesh(
        track(new THREE.CylinderGeometry(radius * 0.48, radius * 0.7, length * 0.2, 16)),
        track(new THREE.MeshStandardMaterial({ color: "#171c20", roughness: 0.55 })),
      );
      nozzle.position.set(0, length / 2 - length * 0.08, 0);
      nozzle.raycast = () => undefined;
      mesh.add(nozzle);
      const inboard = spec.at[2] > 0 ? -1 : 1;
      const stub = new THREE.Mesh(
        track(new THREE.BoxGeometry(radius * 0.55, length * 0.32, radius * 1.25)),
        mat,
      );
      stub.position.set(0, -length * 0.02, inboard * radius * 0.95);
      stub.raycast = () => undefined;
      mesh.add(stub);
    }
    mesh.userData = {
      factId: spec.factId,
      home: mesh.position.clone(),
      explode: new THREE.Vector3(spec.explode[0], spec.explode[1], spec.explode[2]),
      anchor: new THREE.Vector3(...(spec.anchor ?? [0, 0, 0])),
      conversion: spec.conversion === true,
      baseOpacity: opacity,
      labelLift:
        spec.kind === "wing" || spec.kind === "tail"
          ? 0.32
          : spec.kind === "nacelle"
            ? spec.size[0] + 0.24
            : spec.kind === "cyl"
              ? spec.size[1] / 2 + 0.18
              : spec.kind === "sphere" || spec.kind === "canoe"
                ? spec.size[1] / 2 + 0.28
                : spec.size[1] / 2 + 0.2,
    };
    if (spec.conversion) mesh.visible = false;

    if (spec.edges) {
      const lines = new THREE.LineSegments(track(new THREE.EdgesGeometry(geo)), monumentEdge);
      lines.raycast = () => undefined;
      mesh.add(lines);
    }
    if (spec.kind === "canoe") {
      const dashGeo = track(
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(-0.92, -0.15, 0),
          new THREE.Vector3(0, -0.45, 0),
          new THREE.Vector3(0.92, -0.15, 0),
        ]),
      );
      const dash = new THREE.Line(
        dashGeo,
        track(
          new THREE.LineDashedMaterial({
            color: TEAL,
            dashSize: 0.08,
            gapSize: 0.05,
            transparent: true,
          }),
        ),
      );
      dash.computeLineDistances();
      dash.raycast = () => undefined;
      mesh.add(dash);
    }
    if (spec.label && !labeled.has(spec.factId)) {
      labeled.add(spec.factId);
      const fact = getFact(spec.factId);
      const sprite = makeSprite(fact?.title ?? spec.label, fact?.honesty === "we-have-a-record");
      const matSprite = sprite.material as THREE.SpriteMaterial;
      if (matSprite.map) track(matSprite.map);
      track(matSprite);
      sprite.visible = false;
      root.add(sprite);
      mesh.userData.label = sprite;
      addCallout(sprite, mesh, null, CALLOUT_DEG[spec.factId] ?? -90);
    }
    root.add(mesh);
    parts.push(mesh);
  }

  const nose = makeSprite("Nose", true);
  const tailMark = makeSprite("Tail", true);
  for (const sprite of [nose, tailMark]) {
    const matSprite = sprite.material as THREE.SpriteMaterial;
    if (matSprite.map) track(matSprite.map);
    track(matSprite);
  }
  const noseTip = section(0.2);
  const tailTip = section(30.05);
  addCallout(nose, null, [noseTip.x, noseTip.y, 0], -165);
  addCallout(tailMark, null, [tailTip.x, tailTip.y, 0], -25);
  nose.position.set(noseTip.x - 0.85, noseTip.y + 0.65, -0.45);
  tailMark.position.set(tailTip.x + 0.8, tailTip.y + 0.45, 0.45);
  root.add(nose, tailMark);

  const linePos = new Float32Array(240 * 3);
  const lineGeo = track(new THREE.BufferGeometry());
  lineGeo.setAttribute("position", new THREE.BufferAttribute(linePos, 3));
  lineGeo.setDrawRange(0, 0);
  const leaders = new THREE.LineSegments(
    lineGeo,
    track(new THREE.LineBasicMaterial({ color: TEAL, transparent: true, opacity: 0.22 })),
  );
  root.add(leaders);

  const calloutPos = new Float32Array(160 * 3);
  const calloutGeo = track(new THREE.BufferGeometry());
  calloutGeo.setAttribute("position", new THREE.BufferAttribute(calloutPos, 3));
  calloutGeo.setDrawRange(0, 0);
  const calloutLines = new THREE.LineSegments(
    calloutGeo,
    track(
      new THREE.LineBasicMaterial({
        color: INK,
        transparent: true,
        opacity: 0.78,
        depthTest: false,
        depthWrite: false,
      }),
    ),
  );
  calloutLines.frustumCulled = false;
  calloutLines.renderOrder = 7;
  root.add(calloutLines);

  const pickables: THREE.Object3D[] = [hull, ...windows, ...parts];
  const raycaster = new THREE.Raycaster();
  const ndc = new THREE.Vector2();
  const pointer = { x: 0, y: 0, active: false };

  function onDown(event: PointerEvent) {
    pointer.x = event.clientX;
    pointer.y = event.clientY;
    pointer.active = true;
  }
  function onUp(event: PointerEvent) {
    if (!pointer.active || disposed) return;
    pointer.active = false;
    const dx = event.clientX - pointer.x;
    const dy = event.clientY - pointer.y;
    if (dx * dx + dy * dy > 36) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 2 || rect.height < 2) return;
    ndc.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(ndc, camera);
    const hit = raycaster.intersectObjects(pickables, false).find((item) => item.object.visible);
    const id = hit ? (hit.object.userData.factId as string) : null;
    getFrame().onSelect(id);
  }
  canvas.addEventListener("pointerdown", onDown);
  canvas.addEventListener("pointerup", onUp);

  const parent = canvas.parentElement ?? canvas;
  function resize() {
    const w = parent.clientWidth || 1;
    const h = Math.max(parent.clientHeight, 1);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  const observer = new ResizeObserver(() => resize());
  observer.observe(parent);
  resize();

  const camGoal = new THREE.Vector3(start.pos[0], start.pos[1], start.pos[2]);
  const tgtGoal = new THREE.Vector3(start.target[0], start.target[1], start.target[2]);
  let lastCam: CameraPreset = "orbit";
  let blend = 0;
  let last = performance.now();
  let disposed = false;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function apply(frame: HangarFrame) {
    const k = frame.explode / 100;
    const visual =
      frame.selectedId === "canoe" && !frame.conversion ? null : frame.selectedId;
    let count = 0;
    const attr = lineGeo.getAttribute("position") as THREE.BufferAttribute;
    for (const mesh of parts) {
      if (mesh.userData.conversion) mesh.visible = frame.conversion;
      mesh.position.copy(mesh.userData.home).addScaledVector(mesh.userData.explode, k);
      const mat = mesh.material as THREE.MeshStandardMaterial;
      const on = !visual || mesh.userData.factId === visual;
      if (mesh.userData.conversion) {
        mat.opacity = on ? mesh.userData.baseOpacity : 0.12;
      } else if (on) {
        mat.transparent = false;
        mat.opacity = 1;
        mat.depthWrite = true;
      } else {
        mat.transparent = true;
        mat.opacity = 0.16;
        mat.depthWrite = false;
      }
      mat.emissive.set(on && visual ? TEAL : "#000000");
      mat.emissiveIntensity = on && visual ? 0.18 : 0;
      if (mesh.userData.label) {
        const label = mesh.userData.label;
        const named = visual !== null && mesh.userData.factId === visual;
        label.visible = mesh.visible && (k >= 0.4 || named);
        const spriteMat = label.material as THREE.SpriteMaterial;
        spriteMat.opacity = !visual || named ? 1 : 0.55;
        label.renderOrder = named ? 12 : 8;
      }
      if (!mesh.visible) continue;
      const home = mesh.userData.home.clone().add(mesh.userData.anchor);
      const now = mesh.position.clone().add(mesh.userData.anchor);
      if (home.distanceToSquared(now) < 0.004) continue;
      attr.setXYZ(count++, home.x, home.y, home.z);
      attr.setXYZ(count++, now.x, now.y, now.z);
    }
    attr.needsUpdate = true;
    lineGeo.setDrawRange(0, count);

    const hullOpacity = !visual ? 0.32 : visual === "hull" ? 0.4 : 0.14;
    hullMat.opacity = hullOpacity;

    if (frame.camera !== lastCam) {
      lastCam = frame.camera;
      const preset = PRESET[frame.camera];
      camGoal.set(preset.pos[0], preset.pos[1], preset.pos[2]);
      tgtGoal.set(preset.target[0], preset.target[1], preset.target[2]);
      if (reduce) {
        camera.position.copy(camGoal);
        controls.target.copy(tgtGoal);
        blend = 0;
      } else {
        blend = 1;
      }
    }
  }

  const _anchor = new THREE.Vector3();
  const _cam = new THREE.Vector3();
  const _proj = new THREE.Vector3();
  const _edge = new THREE.Vector3();

  function layoutCallouts(frame: HangarFrame) {
    const width = parent.clientWidth || canvas.clientWidth || 1;
    const height = parent.clientHeight || canvas.clientHeight || 1;
    if (width < 4 || height < 4) return;
    camera.updateMatrixWorld();
    const short = Math.min(width, height);
    const targetPx = short < 340 ? 17 : short < 560 ? 19 : 21;
    const maxLead = Math.max(100, Math.min(188, short * 0.32));
    const minLead = Math.max(44, Math.min(68, short * 0.12));
    const startR = Math.min(maxLead * 0.86, Math.max(minLead + 18, short * 0.2));
    const visual = frame.selectedId === "canoe" && !frame.conversion ? null : frame.selectedId;

    const partsShowing = callouts.some((tag) => tag.mesh && tag.sprite.visible);
    for (const tag of callouts) {
      if (tag.mesh) continue;
      const mat = tag.sprite.material as THREE.SpriteMaterial;
      mat.opacity = visual ? 0.45 : 1;
      tag.sprite.visible = !partsShowing;
    }

    type Live = {
      tag: CalloutTag;
      ax: number;
      ay: number;
      az: number;
      ndcZ: number;
      sx: number;
      sy: number;
      px: number;
      py: number;
      hw: number;
      hh: number;
    };
    const live: Live[] = [];

    for (const tag of callouts) {
      if (!tag.sprite.visible) continue;
      if (tag.mesh) _anchor.copy(tag.mesh.position).add(tag.mesh.userData.anchor);
      else if (tag.fixed) _anchor.copy(tag.fixed);
      else continue;
      _cam.copy(_anchor).applyMatrix4(camera.matrixWorldInverse);
      if (_cam.z > -0.05) continue;
      const ax = _anchor.x;
      const ay = _anchor.y;
      const az = _anchor.z;
      const depth = Math.max(0.4, -_cam.z);
      const worldSpan = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * depth;
      const worldH = (targetPx / height) * worldSpan;
      tag.sprite.scale.set(worldH * tag.aspect, worldH, 1);
      const hw = (targetPx * tag.aspect) / 2;
      const hh = targetPx / 2;
      _proj.copy(_anchor).project(camera);
      const sx = (_proj.x * 0.5 + 0.5) * width;
      const sy = (-_proj.y * 0.5 + 0.5) * height;
      live.push({
        tag,
        ax,
        ay,
        az,
        ndcZ: _proj.z,
        sx,
        sy,
        px: sx + Math.cos(tag.angle) * startR,
        py: sy + Math.sin(tag.angle) * startR,
        hw,
        hh,
      });
    }

    const separate = () => {
      for (let i = 0; i < live.length; i += 1) {
        for (let j = i + 1; j < live.length; j += 1) {
          const a = live[i];
          const b = live[j];
          const dx = b.px - a.px;
          const dy = b.py - a.py;
          const overlapX = a.hw + b.hw + 12 - Math.abs(dx);
          const overlapY = a.hh + b.hh + 10 - Math.abs(dy);
          if (overlapX <= 0 || overlapY <= 0) continue;
          if (overlapX < overlapY) {
            const sign = dx === 0 ? (i < j ? -1 : 1) : Math.sign(dx);
            const push = overlapX * 0.5 + 1;
            a.px -= sign * push;
            b.px += sign * push;
          } else {
            const sign = dy === 0 ? -1 : Math.sign(dy);
            const push = overlapY * 0.5 + 1;
            a.py -= sign * push;
            b.py += sign * push;
          }
        }
      }
    };

    const keepRange = (limit: number) => {
      for (const item of live) {
        let vx = item.px - item.sx;
        let vy = item.py - item.sy;
        let len = Math.hypot(vx, vy);
        if (len < 1) {
          vx = Math.cos(item.tag.angle);
          vy = Math.sin(item.tag.angle);
          len = 1;
        }
        const next = Math.min(limit, Math.max(minLead, len));
        if (Math.abs(next - len) < 0.5) continue;
        item.px = item.sx + (vx / len) * next;
        item.py = item.sy + (vy / len) * next;
      }
    };

    const stayOnScreen = () => {
      for (const item of live) {
        const m = 4;
        item.px = Math.min(width - item.hw - m, Math.max(item.hw + m, item.px));
        item.py = Math.min(height - item.hh - m, Math.max(item.hh + m, item.py));
      }
    };

    for (let iter = 0; iter < 12; iter += 1) {
      separate();
      keepRange(maxLead);
      stayOnScreen();
    }
    for (let iter = 0; iter < 6; iter += 1) {
      separate();
      stayOnScreen();
    }
    keepRange(maxLead * 1.15);
    for (let iter = 0; iter < 4; iter += 1) {
      separate();
    }

    const hitsBox = (px: number, py: number, box: Live) =>
      Math.abs(px - box.px) <= box.hw && Math.abs(py - box.py) <= box.hh;
    const overlapsAny = (item: Live, px: number, py: number) => {
      for (const other of live) {
        if (other === item) continue;
        if (
          Math.abs(px - other.px) < item.hw + other.hw + 12 &&
          Math.abs(py - other.py) < item.hh + other.hh + 10
        ) {
          return true;
        }
      }
      return false;
    };
    const rayBlocked = (item: Live, px: number, py: number) => {
      for (let t = 0.2; t <= 0.75; t += 0.18) {
        const x = item.sx + (px - item.sx) * t;
        const y = item.sy + (py - item.sy) * t;
        for (const other of live) {
          if (other === item) continue;
          if (hitsBox(x, y, other)) return true;
        }
      }
      return false;
    };
    for (let pass = 0; pass < 3; pass += 1) {
      for (const item of live) {
        if (!rayBlocked(item, item.px, item.py)) continue;
        const len = Math.max(minLead, Math.hypot(item.px - item.sx, item.py - item.sy));
        const ang = Math.atan2(item.py - item.sy, item.px - item.sx);
        let placed = false;
        for (const step of [0.35, -0.35, 0.7, -0.7, 1.15, -1.15, 1.6, -1.6]) {
          for (const grow of [0, 20, 44]) {
            const radius = Math.min(maxLead * 1.2, len + grow);
            const px = item.sx + Math.cos(ang + step) * radius;
            const py = item.sy + Math.sin(ang + step) * radius;
            if (px < item.hw + 4 || py < item.hh + 4 || px > width - item.hw - 4 || py > height - item.hh - 4) {
              continue;
            }
            if (overlapsAny(item, px, py) || rayBlocked(item, px, py)) continue;
            item.px = px;
            item.py = py;
            placed = true;
            break;
          }
          if (placed) break;
        }
      }
    }

    const attr = calloutGeo.getAttribute("position") as THREE.BufferAttribute;
    let count = 0;
    const cap = calloutPos.length / 3;
    for (const item of live) {
      const ndcX = (item.px / width) * 2 - 1;
      const ndcY = -((item.py / height) * 2 - 1);
      _proj.set(ndcX, ndcY, item.ndcZ).unproject(camera);
      item.tag.sprite.position.copy(_proj);
      const dx = item.sx - item.px;
      const dy = item.sy - item.py;
      const boxX = Math.abs(dx) / Math.max(item.hw, 1);
      const boxY = Math.abs(dy) / Math.max(item.hh, 1);
      const s = Math.max(boxX, boxY);
      if (s <= 1.04 || count + 2 > cap) continue;
      const ex = item.px + dx / s;
      const ey = item.py + dy / s;
      _edge.set((ex / width) * 2 - 1, -((ey / height) * 2 - 1), item.ndcZ).unproject(camera);
      attr.setXYZ(count++, _edge.x, _edge.y, _edge.z);
      attr.setXYZ(count++, item.ax, item.ay, item.az);
    }
    attr.needsUpdate = true;
    calloutGeo.setDrawRange(0, count);
  }

  function tick(now: number) {
    if (disposed) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const frame = getFrame();
    apply(frame);
    if (blend > 0) {
      const t = 1 - Math.exp(-7 * dt);
      camera.position.lerp(camGoal, t);
      controls.target.lerp(tgtGoal, t);
      blend = Math.max(0, blend - dt / 0.6);
    }
    controls.update();
    layoutCallouts(frame);
    renderer.render(scene, camera);
    const canoe = parts.find((mesh) => mesh.userData.factId === "canoe");
    window.__hangar = {
      canoeVisible: canoe?.visible === true,
      cameraY: camera.position.y,
      selectedId: frame.selectedId,
      explode: frame.explode,
      conversion: frame.conversion,
    };
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  return {
    stop() {
      disposed = true;
      observer.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointerup", onUp);
      controls.dispose();
      renderer.dispose();
      for (const item of trash) item.dispose();
    },
  };
}

declare global {
  interface Window {
    __hangar?: {
      canoeVisible: boolean;
      cameraY: number;
      selectedId: string | null;
      explode: number;
      conversion: boolean;
    };
  }
}
