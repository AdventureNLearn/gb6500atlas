import { A as Vector2, C as Raycaster, D as Sprite, E as SphereGeometry, M as WebGLRenderer, O as SpriteMaterial, S as PlaneGeometry, T as Scene, _ as LineSegments, a as CanvasTexture, b as MeshStandardMaterial, c as CylinderGeometry, d as Group, f as HemisphereLight, g as LineDashedMaterial, h as LineBasicMaterial, i as BufferGeometry, j as Vector3, k as TorusGeometry, l as DirectionalLight, m as Line, n as BoxGeometry, o as CircleGeometry, p as LatheGeometry, r as BufferAttribute, s as Color, t as OrbitControls, u as EdgesGeometry, v as Mesh, w as SRGBColorSpace, x as PerspectiveCamera, y as MeshBasicMaterial } from "../_libs/three.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/create-hangar-uMdtWSpW.js
var CREAM = "#efeae0";
var INK = "#1b2430";
var TEAL = "#1f4e5f";
var CARD = "#fffcf6";
var WASH = "#d7e4e8";
var HULLC = "#d7cbb8";
var WARN = "#6b4f2a";
var SLATE = "#3a4652";
var BONE = "#e7e1d4";
var M = 3.03;
var HEIGHT_M = 7.7724;
function xOf(metersFromNose) {
	return -5 + metersFromNose / M;
}
var LOFT = [
	{
		m: 0,
		rz: .045,
		up: .04,
		dn: .03,
		y: .84
	},
	{
		m: .85,
		rz: .2,
		up: .19,
		dn: .14,
		y: .8
	},
	{
		m: 2.15,
		rz: .33,
		up: .34,
		dn: .25,
		y: .76
	},
	{
		m: 4.1,
		rz: .41,
		up: .4,
		dn: .32,
		y: .745
	},
	{
		m: 6.4,
		rz: .446,
		up: .42,
		dn: .35,
		y: .74
	},
	{
		m: 19.6,
		rz: .446,
		up: .42,
		dn: .35,
		y: .74
	},
	{
		m: 22.4,
		rz: .39,
		up: .38,
		dn: .32,
		y: .8
	},
	{
		m: 25.2,
		rz: .27,
		up: .29,
		dn: .22,
		y: .96
	},
	{
		m: 27.6,
		rz: .13,
		up: .16,
		dn: .1,
		y: 1.14
	},
	{
		m: 29.2,
		rz: .045,
		up: .07,
		dn: .035,
		y: 1.28
	},
	{
		m: 30.3,
		rz: .008,
		up: .012,
		dn: .006,
		y: 1.38
	}
];
function section(metersFromNose) {
	let i = 1;
	while (i < LOFT.length - 1 && LOFT[i].m < metersFromNose) i += 1;
	const a = LOFT[i - 1];
	const b = LOFT[i];
	const t = Math.min(1, Math.max(0, (metersFromNose - a.m) / (b.m - a.m)));
	const k = t * t * (3 - 2 * t);
	const mix = (p, q) => p + (q - p) * k;
	return {
		x: xOf(metersFromNose),
		y: mix(a.y, b.y),
		rz: mix(a.rz, b.rz),
		ryUp: mix(a.up, b.up),
		ryDn: mix(a.dn, b.dn)
	};
}
function nacelleGeometry(radius, length) {
	const y0 = -length / 2;
	const pts = [
		new Vector2(radius * .72, y0),
		new Vector2(radius * 1.04, y0 + length * .035),
		new Vector2(radius, y0 + length * .12),
		new Vector2(radius * .97, y0 + length * .5),
		new Vector2(radius * .84, y0 + length * .78),
		new Vector2(radius * .6, y0 + length)
	];
	return new LatheGeometry(pts, 24);
}
function bellyY(metersFromNose) {
	const s = section(metersFromNose);
	return s.y - s.ryDn;
}
function naca(u, thick) {
	const uu = Math.min(.999, Math.max(.001, u));
	return 5 * thick * (.2969 * Math.sqrt(uu) - .126 * uu - .3516 * uu * uu + .2843 * uu ** 3 - .1015 * uu ** 4);
}
function pushSurface(pos, idx, span, chord, sample) {
	const base = pos.length / 3;
	const row = (chord + 1) * 2;
	let sign = 1;
	for (let i = 0; i <= span; i += 1) for (let j = 0; j <= chord; j += 1) {
		const uc = .5 - .5 * Math.cos(j / chord * Math.PI);
		const p = sample(i / span, uc);
		sign = p.sign;
		pos.push(p.x, p.y + p.yt, p.z);
		pos.push(p.x, p.y - p.yt * .88, p.z);
	}
	for (let i = 0; i < span; i += 1) for (let j = 0; j < chord; j += 1) {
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
function fuselageGeometry() {
	const samples = 72;
	const segs = 32;
	const n = 2.2;
	const stations = [];
	for (let i = 0; i <= samples; i += 1) stations.push(section(30.3 * i / samples));
	const pos = [];
	const idx = [];
	for (const st of stations) for (let i = 0; i < segs; i += 1) {
		const a = i / segs * Math.PI * 2;
		const c = Math.cos(a);
		const s = Math.sin(a);
		const ez = Math.sign(c) * Math.abs(c) ** (2 / n);
		const ey = Math.sign(s) * Math.abs(s) ** (2 / n);
		const ry = s >= 0 ? st.ryUp : st.ryDn;
		pos.push(st.x, st.y + ey * ry, ez * st.rz);
	}
	for (let s = 0; s < samples; s += 1) for (let i = 0; i < segs; i += 1) {
		const i2 = (i + 1) % segs;
		const a = s * segs + i;
		const b = s * segs + i2;
		const c = (s + 1) * segs + i;
		const d = (s + 1) * segs + i2;
		idx.push(a, c, b, b, c, d);
	}
	const geo = new BufferGeometry();
	geo.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
	geo.setIndex(idx);
	geo.computeVertexNormals();
	return geo;
}
function wingGeometry() {
	const pos = [];
	const idx = [];
	const rootLe = 12.4;
	const rootChord = 5.15;
	const sweep = 9.8;
	const yRoot = .5;
	for (const side of [1, -1]) pushSurface(pos, idx, 18, 12, (f, uc) => {
		let zf;
		let lift = 0;
		if (f <= .84) zf = f / .84;
		else {
			const w = (f - .84) / .16;
			const bend = w * w * (3 - 2 * w);
			zf = 1 - bend * .03;
			lift = bend * .62;
		}
		const spanFrac = Math.min(f, .84) / .84;
		const chord = (rootChord + -3.8000000000000003 * spanFrac) / M;
		const le = xOf(rootLe + sweep * spanFrac + (f > .84 ? (f - .84) / .16 * .45 : 0));
		const thick = .16 - .05 * spanFrac;
		return {
			x: le + uc * chord,
			y: yRoot + .36 * spanFrac + lift,
			z: side * (.12 + 4.6079207920792085 * zf),
			yt: naca(uc, thick) * chord,
			sign: side
		};
	});
	const geo = new BufferGeometry();
	geo.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
	geo.setIndex(idx);
	geo.computeVertexNormals();
	return geo;
}
function tailGeometry() {
	const pos = [];
	const idx = [];
	const root = section(23.6);
	const y0 = root.y + root.ryUp * .35;
	const y1 = HEIGHT_M / M - .04;
	const spanN = 10;
	const chordN = 8;
	const base = pos.length / 3;
	const row = 18;
	for (let i = 0; i <= spanN; i += 1) {
		const f = i / spanN;
		const y = y0 + (y1 - y0) * f;
		const chord = (4.15 + (2.15 - 4.15) * f) / M;
		const le = xOf(22.9 + 2.35 * f);
		const thick = .12 - .035 * f;
		for (let j = 0; j <= chordN; j += 1) {
			const uc = .5 - .5 * Math.cos(j / chordN * Math.PI);
			const zt = naca(uc, thick) * chord;
			const x = le + uc * chord;
			pos.push(x, y, zt);
			pos.push(x, y, -zt);
		}
	}
	for (let i = 0; i < spanN; i += 1) for (let j = 0; j < chordN; j += 1) {
		const a = base + i * row + j * 2;
		const b = a + row;
		idx.push(a, a + 2, b, a + 2, b + 2, b);
		idx.push(a + 1, b + 1, a + 3, a + 3, b + 1, b + 3);
	}
	const tip = y1;
	for (const side of [1, -1]) pushSurface(pos, idx, 8, 8, (f, uc) => {
		const chord = (2.55 + (1.25 - 2.55) * f) / M;
		return {
			x: xOf(25.9 + 1.15 * f) + uc * chord,
			y: tip + .015 * f,
			z: side * (5.6 / M * f),
			yt: naca(uc, .09) * chord,
			sign: side
		};
	});
	const geo = new BufferGeometry();
	geo.setAttribute("position", new BufferAttribute(new Float32Array(pos), 3));
	geo.setIndex(idx);
	geo.computeVertexNormals();
	return geo;
}
function gearPair(meters, z, wheelR, wheelW, drop) {
	const axleY = wheelR;
	const top = Math.max(bellyY(meters) - .02, axleY + .12);
	const strutH = top - axleY;
	const strutY = (top + axleY) / 2;
	const side = Math.sign(z) || 1;
	return [
		{
			factId: "gear",
			label: "",
			kind: "box",
			size: [
				.06,
				strutH,
				.05
			],
			at: [
				xOf(meters),
				strutY,
				z
			],
			explode: [
				0,
				-drop,
				side * .08
			],
			color: "#2c3540"
		},
		{
			factId: "gear",
			label: "",
			kind: "cyl",
			size: [
				wheelR,
				wheelW,
				0
			],
			at: [
				xOf(meters),
				axleY,
				z + side * .07
			],
			explode: [
				0,
				-drop,
				side * .08
			],
			color: "#1b2126",
			rot: [
				Math.PI / 2,
				0,
				0
			]
		},
		{
			factId: "gear",
			label: "",
			kind: "cyl",
			size: [
				wheelR,
				wheelW,
				0
			],
			at: [
				xOf(meters),
				axleY,
				z - side * .07
			],
			explode: [
				0,
				-drop,
				side * .08
			],
			color: "#1b2126",
			rot: [
				Math.PI / 2,
				0,
				0
			]
		}
	];
}
function cabinParts() {
	const mid = .82;
	const lavM = 18.33;
	const engM = 23.9;
	const eng = section(engM);
	const nacR = .68 / M;
	const nacL = 3.45 / M;
	const nacZ = eng.rz * .72 + nacR * .55;
	const noseM = 4.45;
	const noseR = .125;
	const noseTop = bellyY(noseM);
	const noseH = Math.max(.12, noseTop - noseR);
	return [
		{
			factId: "deck",
			label: "Deck",
			kind: "box",
			size: [
				.42,
				.28,
				.36
			],
			at: [
				xOf(3.35),
				section(3.35).y + .04,
				0
			],
			explode: [
				-.15,
				.55,
				0
			],
			color: WASH,
			edges: true
		},
		{
			factId: "wing",
			label: "Wing",
			kind: "wing",
			size: [
				0,
				0,
				0
			],
			at: [
				0,
				0,
				0
			],
			explode: [
				0,
				-.55,
				0
			],
			color: "#5e6a66",
			anchor: [
				xOf(16.4),
				.72,
				2.35
			]
		},
		{
			factId: "tail",
			label: "Tail",
			kind: "tail",
			size: [
				0,
				0,
				0
			],
			at: [
				0,
				0,
				0
			],
			explode: [
				.2,
				.42,
				0
			],
			color: "#6a6256",
			anchor: [
				xOf(27.1),
				2.05,
				0
			]
		},
		{
			factId: "engine",
			label: "Nacelle",
			kind: "nacelle",
			size: [
				nacR,
				nacL,
				0
			],
			at: [
				xOf(engM),
				eng.y - .03,
				nacZ
			],
			explode: [
				.12,
				0,
				.62
			],
			color: SLATE
		},
		{
			factId: "engine",
			label: "Nacelle",
			kind: "nacelle",
			size: [
				nacR,
				nacL,
				0
			],
			at: [
				xOf(engM),
				eng.y - .03,
				-nacZ
			],
			explode: [
				.12,
				0,
				-.62
			],
			color: SLATE
		},
		{
			factId: "gear",
			label: "Gear",
			kind: "box",
			size: [
				.05,
				noseH,
				.045
			],
			at: [
				xOf(noseM),
				noseR + noseH / 2,
				0
			],
			explode: [
				0,
				-.7,
				0
			],
			color: "#2c3540"
		},
		{
			factId: "gear",
			label: "",
			kind: "cyl",
			size: [
				noseR,
				.07,
				0
			],
			at: [
				xOf(noseM),
				noseR,
				0
			],
			explode: [
				0,
				-.7,
				0
			],
			color: "#1b2126",
			rot: [
				Math.PI / 2,
				0,
				0
			]
		},
		...gearPair(16.7, 1.05, .17, .07, .7),
		...gearPair(16.7, -1.05, .17, .07, .7),
		{
			factId: "suite",
			label: "Suite",
			kind: "box",
			size: [
				.72,
				.52,
				.7
			],
			at: [
				xOf(16.33),
				mid,
				0
			],
			explode: [
				0,
				.9,
				0
			],
			color: WASH,
			edges: true
		},
		{
			factId: "bulkhead",
			label: "Bulkhead",
			kind: "box",
			size: [
				.03,
				.56,
				.74
			],
			at: [
				xOf(17.33),
				mid,
				0
			],
			explode: [
				-.05,
				.72,
				0
			],
			color: BONE,
			edges: true
		},
		{
			factId: "lav",
			label: "Lav",
			kind: "box",
			size: [
				.5,
				.52,
				.46
			],
			at: [
				xOf(lavM),
				mid,
				.12
			],
			explode: [
				0,
				1.05,
				.12
			],
			color: "#9cb8c0",
			edges: true
		},
		{
			factId: "wardrobe",
			label: "Wardrobe",
			kind: "box",
			size: [
				.28,
				.48,
				.2
			],
			at: [
				xOf(lavM),
				mid,
				-.28
			],
			explode: [
				0,
				1.12,
				-.48
			],
			color: BONE,
			edges: true
		},
		{
			factId: "bulkhead",
			label: "Bulkhead",
			kind: "box",
			size: [
				.03,
				.54,
				.7
			],
			at: [
				xOf(19.08),
				.7999999999999999,
				0
			],
			explode: [
				.06,
				.78,
				0
			],
			color: BONE,
			edges: true
		},
		{
			factId: "bags",
			label: "Bags",
			kind: "box",
			size: [
				.58,
				.42,
				.5
			],
			at: [
				xOf(20.13),
				.7999999999999999,
				0
			],
			explode: [
				.2,
				.95,
				0
			],
			color: CARD,
			edges: true
		},
		{
			factId: "tank",
			label: "Tank",
			kind: "cyl",
			size: [
				.1,
				.48,
				0
			],
			at: [
				xOf(lavM),
				.4,
				.04
			],
			explode: [
				0,
				-.72,
				0
			],
			color: WARN,
			rot: [
				0,
				0,
				Math.PI / 2
			]
		},
		{
			factId: "vacuum",
			label: "Vacuum",
			kind: "cyl",
			size: [
				.065,
				.16,
				0
			],
			at: [
				xOf(18.779999999999998),
				.44000000000000006,
				.22
			],
			explode: [
				.08,
				-.62,
				.38
			],
			color: SLATE,
			rot: [
				0,
				0,
				Math.PI / 2
			]
		},
		{
			factId: "panel",
			label: "Panel",
			kind: "box",
			size: [
				.16,
				.08,
				.02
			],
			at: [
				xOf(18.43),
				bellyY(lavM) + .07,
				section(lavM).rz * .78
			],
			explode: [
				0,
				-.88,
				.42
			],
			color: TEAL
		},
		{
			factId: "mast",
			label: "Mast",
			kind: "cyl",
			size: [
				.035,
				.28,
				0
			],
			at: [
				xOf(11.6),
				bellyY(11.6) - .14,
				.04
			],
			explode: [
				0,
				-.75,
				.08
			],
			color: INK
		},
		{
			factId: "mast",
			label: "Mast",
			kind: "cyl",
			size: [
				.035,
				.26,
				0
			],
			at: [
				xOf(18.479999999999997),
				bellyY(18.479999999999997) - .13,
				-.06
			],
			explode: [
				.06,
				-.8,
				-.1
			],
			color: INK
		},
		{
			factId: "apu",
			label: "APU",
			kind: "cyl",
			size: [
				.07,
				.32,
				0
			],
			at: [
				xOf(27.15),
				section(27.15).y,
				0
			],
			explode: [
				.85,
				.08,
				0
			],
			color: SLATE,
			rot: [
				0,
				0,
				-Math.PI / 2
			]
		},
		{
			factId: "canoe",
			label: "Canoe",
			kind: "canoe",
			size: [
				.95,
				.1,
				.42
			],
			at: [
				xOf(lavM),
				bellyY(lavM) - .06,
				0
			],
			explode: [
				0,
				-.78,
				0
			],
			color: TEAL,
			conversion: true
		}
	];
}
var PRESET = {
	orbit: {
		pos: [
			8.4,
			6.2,
			10.4
		],
		target: [
			.05,
			.7,
			0
		]
	},
	side: {
		pos: [
			.15,
			1.45,
			16.2
		],
		target: [
			.15,
			.95,
			0
		]
	},
	under: {
		pos: [
			xOf(18.2),
			-3.45,
			.28
		],
		target: [
			xOf(18.2),
			.42,
			0
		]
	}
};
function makeSprite(text) {
	const canvas = document.createElement("canvas");
	canvas.width = 256;
	canvas.height = 64;
	const g = canvas.getContext("2d");
	if (!g) throw new Error("label canvas failed");
	g.fillStyle = "rgba(255,252,246,0.94)";
	g.fillRect(0, 0, 256, 64);
	g.strokeStyle = TEAL;
	g.lineWidth = 4;
	g.strokeRect(3, 3, 250, 58);
	g.fillStyle = INK;
	g.font = "600 28px sans-serif";
	g.textAlign = "center";
	g.textBaseline = "middle";
	g.fillText(text, 128, 34);
	const tex = new CanvasTexture(canvas);
	tex.colorSpace = SRGBColorSpace;
	const sprite = new Sprite(new SpriteMaterial({
		map: tex,
		transparent: true,
		depthTest: true
	}));
	sprite.scale.set(1.2, .3, 1);
	sprite.raycast = () => void 0;
	return sprite;
}
function markBox(track, material, size, at) {
	const mesh = new Mesh(track(new BoxGeometry(size[0], size[1], size[2])), material);
	mesh.position.set(at[0], at[1], at[2]);
	mesh.raycast = () => void 0;
	return mesh;
}
function shadowDisc(track) {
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
	const tex = track(new CanvasTexture(canvas));
	const mesh = new Mesh(track(new PlaneGeometry(16, 7.4)), track(new MeshBasicMaterial({
		map: tex,
		transparent: true,
		depthWrite: false
	})));
	mesh.rotation.x = -Math.PI / 2;
	mesh.position.set(.2, -.02, 0);
	mesh.raycast = () => void 0;
	return mesh;
}
function mountHangar(canvas, getFrame) {
	const renderer = new WebGLRenderer({
		canvas,
		antialias: true,
		alpha: false
	});
	renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
	renderer.setClearColor(CREAM, 1);
	renderer.outputColorSpace = SRGBColorSpace;
	renderer.toneMapping = 0;
	const scene = new Scene();
	scene.background = new Color(CREAM);
	const camera = new PerspectiveCamera(38, 1, .06, 160);
	const start = PRESET.orbit;
	camera.position.set(start.pos[0], start.pos[1], start.pos[2]);
	const controls = new OrbitControls(camera, canvas);
	controls.enableDamping = true;
	controls.dampingFactor = .08;
	controls.target.set(start.target[0], start.target[1], start.target[2]);
	controls.minDistance = 1.5;
	controls.maxDistance = 36;
	controls.maxPolarAngle = Math.PI * .98;
	controls.minPolarAngle = .02;
	scene.add(new HemisphereLight("#ffffff", "#8a8070", 1.15));
	const dir = new DirectionalLight("#ffffff", .85);
	dir.position.set(6, 10, 8);
	scene.add(dir);
	const fill = new DirectionalLight("#fff6ea", .32);
	fill.position.set(-7, 3, -5);
	scene.add(fill);
	const belly = new DirectionalLight("#efeae0", .34);
	belly.position.set(1, -7, 2);
	scene.add(belly);
	const root = new Group();
	scene.add(root);
	const trash = [];
	const track = (item) => {
		trash.push(item);
		return item;
	};
	scene.add(shadowDisc(track));
	const hullMat = track(new MeshStandardMaterial({
		color: HULLC,
		transparent: true,
		opacity: .3,
		roughness: .55,
		metalness: .04,
		depthWrite: false,
		side: 2
	}));
	const hull = new Mesh(track(fuselageGeometry()), hullMat);
	hull.userData.factId = "hull";
	root.add(hull);
	const edgeMat = track(new LineBasicMaterial({
		color: TEAL,
		transparent: true,
		opacity: .28
	}));
	const monumentEdge = track(new LineBasicMaterial({ color: TEAL }));
	const ringMat = edgeMat;
	for (const meters of [
		2.2,
		6.8,
		12.2,
		17.4,
		21.6,
		25.8
	]) {
		const st = section(meters);
		const pts = [];
		const segs = 40;
		const n = 2.2;
		for (let i = 0; i <= segs; i += 1) {
			const a = i / segs * Math.PI * 2;
			const c = Math.cos(a);
			const s = Math.sin(a);
			const ez = Math.sign(c) * Math.abs(c) ** (2 / n);
			const ey = Math.sign(s) * Math.abs(s) ** (2 / n);
			const ry = s >= 0 ? st.ryUp : st.ryDn;
			pts.push(new Vector3(st.x, st.y + ey * ry, ez * st.rz));
		}
		const ring = new Line(track(new BufferGeometry().setFromPoints(pts)), ringMat);
		ring.raycast = () => void 0;
		root.add(ring);
	}
	const parts = [];
	const windows = [];
	const paneGeo = track(new SphereGeometry(.05, 10, 8));
	const glass = track(new MeshStandardMaterial({
		color: "#1c2a32",
		roughness: .22,
		metalness: .12,
		transparent: true,
		opacity: .92
	}));
	for (let meters = 7.5; meters <= 16.7; meters += .78) {
		const st = section(meters);
		for (const side of [1, -1]) {
			const pane = new Mesh(paneGeo, glass);
			pane.scale.set(1.15, .72, .38);
			pane.position.set(st.x, st.y + .04, side * (st.rz + .008));
			pane.userData.factId = "hull";
			pane.raycast = () => void 0;
			root.add(pane);
		}
	}
	const windGeo = track(new BoxGeometry(.34, .2, .22));
	for (const side of [1, -1]) {
		const wind = new Mesh(windGeo, glass);
		const st = section(2.65);
		wind.position.set(st.x, st.y + .16, side * .1);
		wind.rotation.y = side * .55;
		wind.rotation.z = -.35;
		wind.userData.factId = "deck";
		root.add(wind);
		windows.push(wind);
	}
	for (const spec of cabinParts()) {
		let geo;
		if (spec.kind === "wing") geo = wingGeometry();
		else if (spec.kind === "tail") geo = tailGeometry();
		else if (spec.kind === "nacelle") geo = nacelleGeometry(spec.size[0], spec.size[1]);
		else if (spec.kind === "cyl") geo = new CylinderGeometry(spec.size[0], spec.size[0], spec.size[1], 16);
		else if (spec.kind === "sphere" || spec.kind === "canoe") geo = new SphereGeometry(1, 24, 16);
		else geo = new BoxGeometry(spec.size[0], spec.size[1], spec.size[2]);
		track(geo);
		const opacity = spec.conversion ? .38 : 1;
		const mat = track(new MeshStandardMaterial({
			color: spec.color,
			roughness: .72,
			metalness: 0,
			transparent: spec.conversion === true,
			opacity,
			depthWrite: spec.conversion !== true
		}));
		const mesh = new Mesh(geo, mat);
		mesh.position.set(spec.at[0], spec.at[1], spec.at[2]);
		if (spec.kind === "sphere" || spec.kind === "canoe") mesh.scale.set(spec.size[0] / 2, spec.size[1] / 2, spec.size[2] / 2);
		if (spec.kind === "wing") {
			const fairing = new Mesh(track(new SphereGeometry(1, 18, 12)), mat);
			fairing.scale.set(.95, .11, .38);
			fairing.position.set(xOf(15.2), .36, 0);
			fairing.raycast = () => void 0;
			mesh.add(fairing);
			const mark = track(new MeshStandardMaterial({
				color: "#3e4744",
				roughness: .55,
				metalness: .05
			}));
			for (const side of [1, -1]) {
				mesh.add(markBox(track, mark, [
					.42,
					.02,
					1.35
				], [
					xOf(16.9),
					.52,
					side * 1.15
				]));
				mesh.add(markBox(track, mark, [
					.28,
					.018,
					.85
				], [
					xOf(21.4),
					.78,
					side * 3.35
				]));
			}
		}
		if (spec.factId === "tail") {
			const mark = track(new MeshStandardMaterial({
				color: "#3e4744",
				roughness: .55
			}));
			mesh.add(markBox(track, mark, [
				.08,
				.7,
				.02
			], [
				xOf(26.7),
				1.7,
				0
			]));
		}
		if (spec.factId === "lav") {
			const door = new Mesh(track(new BoxGeometry(.02, .32, .22)), track(new MeshStandardMaterial({
				color: "#7f9aa3",
				roughness: .7
			})));
			door.position.set(-.24, -.02, 0);
			door.raycast = () => void 0;
			mesh.add(door);
		}
		if (spec.factId === "panel") {
			const hinge = new Mesh(track(new BoxGeometry(.16, .015, .03)), track(new MeshStandardMaterial({
				color: "#163844",
				roughness: .5
			})));
			hinge.position.set(0, .04, 0);
			hinge.raycast = () => void 0;
			mesh.add(hinge);
		}
		if (spec.factId === "apu") {
			const exhaust = new Mesh(track(new CylinderGeometry(.035, .05, .12, 12)), track(new MeshStandardMaterial({
				color: "#1b2126",
				roughness: .45
			})));
			exhaust.position.set(0, .2, 0);
			exhaust.raycast = () => void 0;
			mesh.add(exhaust);
		}
		if (spec.rot) mesh.rotation.set(spec.rot[0], spec.rot[1], spec.rot[2]);
		if (spec.kind === "nacelle") {
			mesh.rotation.z = -Math.PI / 2;
			const radius = spec.size[0];
			const length = spec.size[1];
			const lip = new Mesh(track(new TorusGeometry(radius * .9, radius * .16, 8, 18)), track(new MeshStandardMaterial({
				color: "#2c363e",
				roughness: .4,
				metalness: .2
			})));
			lip.rotation.x = Math.PI / 2;
			lip.position.set(0, -length / 2 + .02, 0);
			lip.raycast = () => void 0;
			mesh.add(lip);
			const intake = new Mesh(track(new CircleGeometry(radius * .68, 18)), track(new MeshBasicMaterial({ color: "#12171b" })));
			intake.rotation.x = Math.PI / 2;
			intake.position.set(0, -length / 2 + .05, 0);
			intake.raycast = () => void 0;
			mesh.add(intake);
			const nozzle = new Mesh(track(new CylinderGeometry(radius * .48, radius * .7, length * .2, 16)), track(new MeshStandardMaterial({
				color: "#171c20",
				roughness: .55
			})));
			nozzle.position.set(0, length / 2 - length * .08, 0);
			nozzle.raycast = () => void 0;
			mesh.add(nozzle);
			const inboard = spec.at[2] > 0 ? -1 : 1;
			const stub = new Mesh(track(new BoxGeometry(radius * .55, length * .32, radius * 1.25)), mat);
			stub.position.set(0, -length * .02, inboard * radius * .95);
			stub.raycast = () => void 0;
			mesh.add(stub);
		}
		mesh.userData = {
			factId: spec.factId,
			home: mesh.position.clone(),
			explode: new Vector3(spec.explode[0], spec.explode[1], spec.explode[2]),
			anchor: new Vector3(...spec.anchor ?? [
				0,
				0,
				0
			]),
			conversion: spec.conversion === true,
			baseOpacity: opacity,
			labelLift: spec.kind === "wing" || spec.kind === "tail" ? .32 : spec.kind === "nacelle" ? spec.size[0] + .24 : spec.kind === "cyl" ? spec.size[1] / 2 + .18 : spec.kind === "sphere" || spec.kind === "canoe" ? spec.size[1] / 2 + .28 : spec.size[1] / 2 + .2
		};
		if (spec.conversion) mesh.visible = false;
		if (spec.edges) {
			const lines = new LineSegments(track(new EdgesGeometry(geo)), monumentEdge);
			lines.raycast = () => void 0;
			mesh.add(lines);
		}
		if (spec.kind === "canoe") {
			const dashGeo = track(new BufferGeometry().setFromPoints([
				new Vector3(-.92, -.15, 0),
				new Vector3(0, -.45, 0),
				new Vector3(.92, -.15, 0)
			]));
			const dash = new Line(dashGeo, track(new LineDashedMaterial({
				color: TEAL,
				dashSize: .08,
				gapSize: .05,
				transparent: true
			})));
			dash.computeLineDistances();
			dash.raycast = () => void 0;
			mesh.add(dash);
		}
		if (spec.label && spec.factId !== "bulkhead" && spec.factId !== "hull") {
			const sprite = makeSprite(spec.label);
			const matSprite = sprite.material;
			if (matSprite.map) track(matSprite.map);
			track(matSprite);
			sprite.visible = false;
			root.add(sprite);
			mesh.userData.label = sprite;
		}
		root.add(mesh);
		parts.push(mesh);
	}
	const nose = makeSprite("NOSE");
	const tail = makeSprite("TAIL");
	for (const sprite of [nose, tail]) {
		const matSprite = sprite.material;
		if (matSprite.map) track(matSprite.map);
		track(matSprite);
		sprite.scale.set(1.15, .29, 1);
	}
	nose.position.set(-5.05, 1.45, 0);
	tail.position.set(4.72, 1.95, 0);
	root.add(nose, tail);
	const linePos = /* @__PURE__ */ new Float32Array(720);
	const lineGeo = track(new BufferGeometry());
	lineGeo.setAttribute("position", new BufferAttribute(linePos, 3));
	lineGeo.setDrawRange(0, 0);
	const leaders = new LineSegments(lineGeo, track(new LineBasicMaterial({
		color: TEAL,
		transparent: true,
		opacity: .4
	})));
	root.add(leaders);
	const pickables = [
		hull,
		...windows,
		...parts
	];
	const raycaster = new Raycaster();
	const ndc = new Vector2();
	const pointer = {
		x: 0,
		y: 0,
		active: false
	};
	function onDown(event) {
		pointer.x = event.clientX;
		pointer.y = event.clientY;
		pointer.active = true;
	}
	function onUp(event) {
		if (!pointer.active || disposed) return;
		pointer.active = false;
		const dx = event.clientX - pointer.x;
		const dy = event.clientY - pointer.y;
		if (dx * dx + dy * dy > 36) return;
		const rect = canvas.getBoundingClientRect();
		if (rect.width < 2 || rect.height < 2) return;
		ndc.x = (event.clientX - rect.left) / rect.width * 2 - 1;
		ndc.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
		raycaster.setFromCamera(ndc, camera);
		const hit = raycaster.intersectObjects(pickables, false).find((item) => item.object.visible);
		const id = hit ? hit.object.userData.factId : null;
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
	const camGoal = new Vector3(start.pos[0], start.pos[1], start.pos[2]);
	const tgtGoal = new Vector3(start.target[0], start.target[1], start.target[2]);
	let lastCam = "orbit";
	let blend = 0;
	let last = performance.now();
	let disposed = false;
	const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	function apply(frame) {
		const k = frame.explode / 100;
		const visual = frame.selectedId === "canoe" && !frame.conversion ? null : frame.selectedId;
		let count = 0;
		const attr = lineGeo.getAttribute("position");
		for (const mesh of parts) {
			if (mesh.userData.conversion) mesh.visible = frame.conversion;
			mesh.position.copy(mesh.userData.home).addScaledVector(mesh.userData.explode, k);
			const mat = mesh.material;
			const on = !visual || mesh.userData.factId === visual;
			if (mesh.userData.conversion) mat.opacity = on ? mesh.userData.baseOpacity : .12;
			else if (on) {
				mat.transparent = false;
				mat.opacity = 1;
				mat.depthWrite = true;
			} else {
				mat.transparent = true;
				mat.opacity = .16;
				mat.depthWrite = false;
			}
			mat.emissive.set(on && visual ? TEAL : "#000000");
			mat.emissiveIntensity = on && visual ? .18 : 0;
			if (mesh.userData.label) {
				const label = mesh.userData.label;
				label.position.copy(mesh.position).add(mesh.userData.anchor);
				label.position.y += mesh.userData.labelLift;
				label.visible = mesh.visible && visual !== null && mesh.userData.factId === visual;
			}
			if (!mesh.visible) continue;
			const home = mesh.userData.home.clone().add(mesh.userData.anchor);
			const now = mesh.position.clone().add(mesh.userData.anchor);
			if (home.distanceToSquared(now) < .004) continue;
			attr.setXYZ(count++, home.x, home.y, home.z);
			attr.setXYZ(count++, now.x, now.y, now.z);
		}
		attr.needsUpdate = true;
		lineGeo.setDrawRange(0, count);
		hullMat.opacity = !visual ? .32 : visual === "hull" ? .4 : .14;
		if (frame.camera !== lastCam) {
			lastCam = frame.camera;
			const preset = PRESET[frame.camera];
			camGoal.set(preset.pos[0], preset.pos[1], preset.pos[2]);
			tgtGoal.set(preset.target[0], preset.target[1], preset.target[2]);
			if (reduce) {
				camera.position.copy(camGoal);
				controls.target.copy(tgtGoal);
				blend = 0;
			} else blend = 1;
		}
	}
	function tick(now) {
		if (disposed) return;
		const dt = Math.min(.05, (now - last) / 1e3);
		last = now;
		const frame = getFrame();
		apply(frame);
		if (blend > 0) {
			const t = 1 - Math.exp(-7 * dt);
			camera.position.lerp(camGoal, t);
			controls.target.lerp(tgtGoal, t);
			blend = Math.max(0, blend - dt / .6);
		}
		controls.update();
		renderer.render(scene, camera);
		const canoe = parts.find((mesh) => mesh.userData.factId === "canoe");
		window.__hangar = {
			canoeVisible: canoe?.visible === true,
			cameraY: camera.position.y,
			selectedId: frame.selectedId,
			explode: frame.explode,
			conversion: frame.conversion
		};
		requestAnimationFrame(tick);
	}
	requestAnimationFrame(tick);
	return { stop() {
		disposed = true;
		observer.disconnect();
		canvas.removeEventListener("pointerdown", onDown);
		canvas.removeEventListener("pointerup", onUp);
		controls.dispose();
		renderer.dispose();
		for (const item of trash) item.dispose();
	} };
}
//#endregion
export { mountHangar };
