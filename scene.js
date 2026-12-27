/* 3D тайз: зүсмэл гэр, зуун айлын тосгон, зах зээлийн цамхгууд (three.js) */
const Stage = (() => {
  const cv = document.getElementById('gl'), lab = document.getElementById('labels');
  let R; try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true }); } catch (e) { return { set() {}, ok: false, pick() {} }; }
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.12;
  const sc = new THREE.Scene(), cam = new THREE.PerspectiveCamera(32, 1, .5, 200);
  const hemi = new THREE.HemisphereLight(0xffffff, 0xcbbfb2, 1.5), sun = new THREE.DirectionalLight(0xfff1dd, 2.6);
  sun.position.set(-8, 16, 13); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .03;
  Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 15, bottom: -13, far: 50 }); sc.add(hemi, sun);
  const M = (c, o) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .85 }, o));
  const G = p => { const g = new THREE.Group(); (p || sc).add(g); return g; };
  const add = (p, geo, m, x, y, z, sh = 1) => { const o = new THREE.Mesh(geo, m.isMaterial ? m : M(m)); o.position.set(x, y, z); o.castShadow = o.receiveShadow = !!sh; p.add(o); return o; };
  const B = (p, w, h, d, m, x, y, z, sh) => add(p, new THREE.BoxGeometry(w, h, d), m, x, y + h / 2, z, sh);   // y = доод ирмэг
  const CY = (p, r, h, m, x, y, z, r2 = r, n = 28) => add(p, new THREE.CylinderGeometry(r2, r, h, n), m, x, y + h / 2, z);
  const S = (p, r, m, x, y, z) => add(p, new THREE.SphereGeometry(r, 24, 16), m, x, y, z);

  /* ---------- ГЭР ---------- */
  const house = G(), yard = G(house), f1 = G(house), f2 = G(house), roof = G(house);
  const wall = M(0xf7f3ee), wall2 = M(0xe6d5cb), edge = M(0x2b2c35), wood = M(0xc99a6b), tile = M(0xbfd3d8), white = M(0xffffff, { roughness: .5 }), red = M(0xc4122f), wine = M(0x4a0f24), dark = M(0x2b2c35), linen = M(0xefe6da), cloth = M(0xd98a6a);
  CY(yard, 8.7, .35, M(0xa9b98f), .4, -.6, .5, 8.5, 64); B(yard, 2, .06, 3.3, M(0xdcd3c7), 3.8, -.25, 5.6);
  const tree = (x, z, s) => { CY(yard, .13 * s, 1.1 * s, M(0x7a573c), x, -.25, z); S(yard, .85 * s, M(0x6d9468), x, 1.5 * s, z); S(yard, .6 * s, M(0x7fa676), x + .45 * s, 1.15 * s, z + .2); };
  tree(7.3, -2.2, 1.25); tree(7.6, 1.4, .8); tree(-5.4, 5.2, .55);
  for (let i = 0; i < 7; i++) B(yard, .09, .6, .09, white, -3.9 + i * .95, -.25, 6.6, 1); B(yard, 5.9, .09, .06, white, -1.05, .15, 6.6);
  const W = 11, D = 7, H = 2.9;
  const shell = (g, col, back) => { B(g, W + .3, .25, D + .3, edge, 0, -.25, 0); B(g, W, .04, D, col, 0, 0, 0); };
  shell(f1, wood); shell(f2, wood);
  // цонхтой арын хана
  const back = (g, wins, mat) => { let x = -W / 2; const t = .16, z = -D / 2; for (const [a, w] of wins) { B(g, a - x, H, t, mat, (x + a) / 2, 0, z); B(g, w, .95, t, mat, a + w / 2, 0, z); B(g, w, .45, t, mat, a + w / 2, H - .45, z); B(g, w, 1.5, .05, glass, a + w / 2, .95, z, 0); B(g, .06, 1.5, .1, white, a + w / 2, .95, z); x = a + w; } B(g, W / 2 - x, H, t, mat, (x + W / 2) / 2, 0, z); };
  const glass = M(0xbfe2ee, { transparent: true, opacity: .55, emissive: 0xffc36b, emissiveIntensity: 0 });
  back(f1, [[-4.2, 1.6], [-.8, 2]], wall); back(f2, [[-4.4, 1.1], [-1, 1.8], [2.8, 1.8]], wall2);
  for (const g of [f1, f2]) { B(g, .16, H, D, g === f1 ? wall : wall2, -W / 2, 0, 0); B(g, .16, .55, D, white, W / 2, 0, 0); }
  B(f1, .12, H, 3.9, wall, -1.75, 0, -1.55); B(f1, .12, H, 3.2, wall, 2.35, 0, -1.9); B(f2, .12, H, 4.6, wall2, -2, 0, -1.2); B(f2, .12, H, 4.6, wall2, 1.9, 0, -1.2);
  // орц: хаалгатай урд хана
  B(f1, .55, H, .16, wall, 2.65, 0, 3.5); B(f1, 1.05, H, .16, wall, 4.98, 0, 3.5); B(f1, 1.5, .6, .16, wall, 3.68, 2.3, 3.5);
  const door = G(f1); door.position.set(2.95, 0, 3.5); B(door, 1.46, 2.26, .1, red, .73, .02, 0); S(door, .07, M(0xffd9a0, { metalness: .6, roughness: .3 }), 1.25, 1.1, .1);
  B(f1, 2.4, .12, 1.3, edge, 3.7, 2.95, 4.05); B(f1, 1.9, .12, .9, M(0xb9b2a8), 3.68, -.25, 4.1);
  // гал тогоо
  B(f1, 3.5, .9, .75, M(0x7c2438), -3.65, 0, -3); B(f1, 3.6, .07, .82, white, -3.65, .9, -3); B(f1, .85, 2.05, .8, white, -2.3, 0, -3); B(f1, .9, .04, .65, dark, -3.5, .97, -3);
  B(f1, .8, .5, .5, M(0xcfcac4), -3.5, 2.15, -3.15); const pot = CY(f1, .22, .24, dark, -3.35, 1.01, -2.95);
  CY(f1, .75, .07, white, -3.6, .78, .6, .75, 40); CY(f1, .07, .78, dark, -3.6, 0, .6); for (const a of [0, 2.1, 4.2]) CY(f1, .24, .46, wood, -3.6 + Math.cos(a) * 1.1, 0, .6 + Math.sin(a) * 1.1);
  // зочны өрөө
  B(f1, 3.1, .05, 2.6, M(0xe7b9a4), .3, .04, .7, 0); B(f1, 2.5, .42, .95, wine, .3, .12, 1.9); B(f1, 2.5, .5, .28, wine, .3, .5, 2.28); B(f1, .25, .62, .95, wine, -1.02, .12, 1.9); B(f1, .25, .62, .95, wine, 1.62, .12, 1.9); B(f1, .5, .34, .14, cloth, -.5, .54, 2.05);
  B(f1, 2.5, .45, .5, wood, .3, .05, -3.05); const tv = B(f1, 1.9, 1.08, .07, dark, .3, .75, -3.2); const scr = B(f1, 1.8, .98, .02, M(0x3b0b1c, { emissive: 0xc4122f, emissiveIntensity: .5 }), .3, .8, -3.15, 0);
  CY(f1, .4, .3, wood, .3, .05, .35); CY(f1, .2, .06, dark, 2, .04, -3); CY(f1, .03, 1.6, dark, 2, .04, -3); CY(f1, .32, .34, M(0xfff0d8, { emissive: 0xffc36b, emissiveIntensity: .7 }), 2, 1.6, -3, .2);
  // хонгил
  B(f1, 1.5, .4, .4, wood, 3.9, .04, -3.1); B(f1, 1.7, .08, .1, wood, 3.9, 1.8, -3.36); B(f1, .5, .95, .15, wine, 3.5, .85, -3.25); B(f1, .5, 1.05, .15, cloth, 4.2, .75, -3.25); B(f1, 1.5, .03, 1, M(0x9a4a55), 3.7, .04, 2.4, 0);
  // угаалгын өрөө
  B(f2, 3.4, .03, 6.8, tile, -3.75, .04, 0, 0); B(f2, 1.1, .62, 2, white, -4.75, .04, -2.2); B(f2, .85, .08, 1.7, M(0x9fd0dd), -4.75, .6, -2.2); B(f2, .85, .95, .75, white, -2.65, .04, -2.9);
  const drum = CY(f2, .27, .04, dark, -2.65, .3, -2.52); drum.rotation.x = Math.PI / 2; drum.position.y = .52; B(f2, .75, .8, .5, wood, -3.7, .04, -3.15); CY(f2, .28, .14, white, -3.7, .84, -3.15);
  // хүүхдийн өрөө
  B(f2, 1.2, .4, 2.3, white, -1.2, .04, -2); B(f2, 1.1, .16, 2.1, M(0xf2b35e), -1.2, .44, -1.95); B(f2, .8, .14, .4, white, -1.2, .58, -2.8); B(f2, 1.4, .06, .6, wood, 1, .8, -3); B(f2, .06, .8, .5, wood, .4, .02, -3); B(f2, .06, .8, .5, wood, 1.6, .02, -3);
  CY(f2, 1, .03, M(0x8fb7c4), .1, .04, .6); B(f2, .35, .35, .35, red, .6, .06, .9); B(f2, .3, .3, .3, M(0xf2b35e), .25, .06, 1.2); S(f2, .22, cloth, -.4, .28, 1.1);
  // унтлагын өрөө
  B(f2, 2, .38, 2.3, wood, 3.7, .04, -2.1); B(f2, 1.9, .2, 2.2, linen, 3.7, .42, -2.05); B(f2, 1.92, .22, 1.3, wine, 3.7, .43, -1.55); B(f2, 2, 1, .12, wood, 3.7, .04, -3.3); B(f2, .7, .16, .42, white, 3.2, .6, -2.85); B(f2, .7, .16, .42, white, 4.2, .6, -2.85); B(f2, 1.1, 2.1, .6, white, 4.75, .04, .8);
  // дээвэр
  const rs = M(0x4a4b57), rl = 4.55; for (const s of [1, -1]) { const p = B(roof, W + 1.1, .2, rl, rs, 0, 0, 0); p.position.set(0, 1.02, s * 2.05); p.rotation.x = s * .47; }
  const gs = new THREE.Shape(); gs.moveTo(-3.6, 0); gs.lineTo(3.6, 0); gs.lineTo(0, 1.85); for (const x of [-W / 2 - .02, W / 2 - .14]) { const m = add(roof, new THREE.ExtrudeGeometry(gs, { depth: .16, bevelEnabled: false }), wall2, x, 0, 0); m.rotation.y = Math.PI / 2; }
  B(roof, .8, 1.5, .8, M(0xa9a29a), -3.2, 1.1, -1.4); B(roof, W + .3, .18, D + .3, edge, 0, -.16, 0);

  // төхөөрөмж
  const glow = () => M(0xffffff, { roughness: .35, emissive: 0xc4122f, emissiveIntensity: 0 });
  const dev = {}, mk = (id, g, x, y, z, fn) => { const o = G(g); o.position.set(x, y, z); const m = glow(); fn(o, m); const ring = new THREE.Mesh(new THREE.TorusGeometry(.42, .035, 10, 40), new THREE.MeshBasicMaterial({ color: 0xc4122f, transparent: true, opacity: 0 })); o.add(ring); dev[id] = { o, m, ring, id }; o.traverse(k => k.userData.dev = id); };
  mk('cam', f1, -1.25, 1.62, -2.85, (o, m) => { B(o, .5, .05, .4, wood, 0, -.35, -.1); CY(o, .17, .22, m, 0, -.3, 0); S(o, .22, m, 0, .08, 0); S(o, .13, dark, 0, .08, .13); });
  mk('hub', f1, .35, .72, -2.8, (o, m) => { B(o, .2, .42, .12, m, 0, -.22, 0); CY(o, .02, .2, white, 0, .2, 0); });
  mk('gas', f1, -4.6, 1.5, -3.3, (o, m) => { const c = CY(o, .22, .12, m, 0, 0, 0); c.rotation.x = Math.PI / 2; c.position.y = 0; });
  mk('smoke', f1, -3, 2.7, 2.7, (o, m) => { CY(o, .26, .13, m, 0, -.08, 0); });
  mk('door', f1, 4.05, 2.2, 3.66, (o, m) => { B(o, .12, .42, .1, m, 0, -.2, 0); B(o, .07, .24, .08, m, .16, -.1, 0); });
  mk('water', f2, -3.4, .14, 1.2, (o, m) => { B(o, .34, .15, .34, m, 0, -.07, 0); });
  const camDev = dev.cam.o; const cone = new THREE.Mesh(new THREE.ConeGeometry(1.7, 4.2, 40, 1, true), new THREE.MeshBasicMaterial({ color: 0x0b9f7a, transparent: true, opacity: .2, side: THREE.DoubleSide, depthWrite: false })); cone.geometry.translate(0, -2.1, 0); cone.rotation.x = -1.0; const cp = G(camDev); cp.add(cone);

  // хүмүүс
  const person = (g, h, col, hair, x, y, z) => { const o = G(g); o.position.set(x, y, z); CY(o, h * .15, h * .62, M(col), 0, 0, 0, h * .1); S(o, h * .14, M(0xf0c6a4), 0, h * .76, 0); S(o, h * .145, M(hair), 0, h * .8, -h * .03); return o; };
  const who = {
    child: person(f1, 1.15, 0xf2a33c, 0x2a1b14, .9, .06, .3), elder: person(f1, 1.35, 0x7d6aa0, 0xd8d4d0, .3, .34, 1.75), adult: person(f1, 1.65, 0x2f6d86, 0x2a1b14, 3.6, .05, 1), intruder: person(f1, 1.75, 0x15161c, 0x101014, 3.65, .05, 2.4)
  };
  const dog = who.dog = G(f1); dog.position.set(-.2, .08, .5); { const m = M(0xd8a566); B(dog, .7, .3, .28, m, 0, .28, 0); S(dog, .2, m, .45, .7, 0); B(dog, .2, .1, .14, m, .62, .6, 0); for (const [x, z] of [[-.27, -.09], [-.27, .09], [.27, -.09], [.27, .09]]) B(dog, .08, .3, .08, m, x, 0, z); const t = B(dog, .3, .07, .07, m, -.45, .55, 0); t.rotation.z = -.6; }
  const boxes = who.boxes = G(f1); for (const [s, x, y, z] of [[.75, 3.2, .04, .6], [.6, 4.1, .04, 1.1], [.5, 3.3, .79, .6], [.6, 1.3, .06, .6]]) { B(boxes, s, s, s, M(0xc99a6b), x, y, z); B(boxes, s * 1.01, s * 1.01, .1, M(0xe5c79d), x, y, z); }

  // эффект
  const water = G(house), puddle = CY(f2, 1, .02, M(0x1f86b5, { transparent: true, opacity: .88, roughness: .1 }), -3, .07, -.4, 1, 40); puddle.castShadow = false;
  const drops = [...Array(16)].map((_, i) => { const d = S(water, .07, M(0x3aa0c9, { emissive: 0x1d6d92, emissiveIntensity: .5 }), 0, 0, 0); d.scale.y = 1.7; return d; });
  const puffs = [...Array(16)].map(() => { const p = S(f1, .3, new THREE.MeshStandardMaterial({ color: 0x6e6a70, transparent: true, opacity: .5, depthWrite: false }), 0, 0, 0); p.castShadow = false; return p; });
  const lamps = [[f1, -3.4, 2.4, 0], [f1, .3, 2.4, .5], [f1, 3.8, 2.4, 0], [f2, -.1, 2.4, 0], [f2, 3.7, 2.4, 0]].map(([g, x, y, z]) => { const l = new THREE.PointLight(0xffb45e, 0, 9, 1.6); l.position.set(x, y, z); g.add(l); return l; });
  const alarm = new THREE.PointLight(0xff1f3d, 0, 16, 1.2); alarm.position.set(0, 3, 4.5); house.add(alarm);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(8.6, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x5fe0b7, transparent: true, opacity: 0, depthWrite: false, side: THREE.BackSide })); dome.position.y = -.3; house.add(dome);
  const domeW = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.SphereGeometry(8.6, 20, 8, 0, Math.PI * 2, 0, Math.PI / 2)), new THREE.LineBasicMaterial({ color: 0x5fe0b7, transparent: true, opacity: 0 })); domeW.position.y = -.3; house.add(domeW);
  const sig = [...Array(16)].map(() => { const b = new THREE.Mesh(new THREE.SphereGeometry(.12, 12, 10), new THREE.MeshBasicMaterial({ color: 0xff2446, depthTest: false, transparent: true })); sc.add(b); return b; });

  /* ---------- ЗУУН АЙЛ ---------- */
  const vill = G(), N = 100, im = (geo, m) => { const o = new THREE.InstancedMesh(geo, m || M(0xffffff), N); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; vill.add(o); return o; };
  const up = (g, y) => (g.translate(0, y, 0), g);
  const roofG = new THREE.CylinderGeometry(.01, .74, .5, 4); roofG.rotateY(Math.PI / 4);
  const I = { hb: im(up(new THREE.BoxGeometry(.9, .75, .9), .375)), hr: im(up(roofG, 1)), gb: im(up(new THREE.CylinderGeometry(.55, .58, .48, 20), .24)), gr: im(up(new THREE.CylinderGeometry(.12, .62, .34, 20), .65)) };
  for (const k in I) for (let i = 0; i < N; i++) I[k].setColorAt(i, new THREE.Color(1, 1, 1));
  const plate = CY(vill, 1, .3, M(0x8f9d86), 0, -.32, 0, 1, 72), plate2 = CY(vill, 1, .3, M(0x8f9d86), 0, -.32, 0, 1, 72);
  const U = [...Array(N)].map((_, i) => ({ x: 0, z: 0, k: i < 49 ? 0 : 1, c: new THREE.Color(0xffffff), s: 1, tx: 0, tz: 0, tk: i < 49 ? 0 : 1, tc: new THREE.Color(0xffffff), ts: 1 }));
  const P2 = { a: { r: 5, x: -5.6, z: 0 }, b: { r: 5, x: 5.6, z: 0 } };
  const lay = { geo(i) { // хот нягт, хөдөө тархай
      if (i < 49) return [-6.4 + (i % 7 - 3) * 1.12, (Math.floor(i / 7) - 3) * 1.12];
      const j = i - 49, r = .62 * Math.sqrt(j + .5) * 1.18, a = j * 2.39996; return [5.6 + r * Math.cos(a) * 1.05, r * Math.sin(a)]; },
    grid(i) { return [(Math.floor(i / 10) - 4.5) * 1.35, (4.5 - i % 10) * 1.35]; } };

  /* ---------- ЦАМХАГ ---------- */
  const tow = G(), T = []; { let v = 207; const vs = [162.8]; for (let y = 2026; y <= 2033; y++) { vs.push(y === 2033 ? 887.4 : v); v *= 1.231; }
    vs.forEach((v, i) => { const g = G(tow), h = v / 100, last = i === 8 || !i, m = M(last ? 0xffffff : 0xe8a0aa); g.position.x = (i - 4) * 1.5; B(g, 1.1, h, 1.1, m, 0, 0, 0); const r = CY(g, .95, .6, M(0x4a0f24), 0, h, 0, .01, 4); r.rotation.y = Math.PI / 4; for (let k = 0; k < Math.floor(h / .8); k++) for (const x of [-.25, .25]) B(g, .24, .34, .03, M(0xffc36b, { emissive: 0xffb04a, emissiveIntensity: .7 }), x, .3 + k * .8, .56, 0); T.push({ g, h, v, y: 2025 + i }); });
    B(tow, 15.5, .25, 3, M(0x6d0a1e), 0, -.26, 0); }

  /* ---------- ТӨЛӨВ ---------- */
  const cur = { t: new THREE.Vector3(0, 3, 0), az: .3, el: .3, d: 24, e: 0, night: 1, ox: 0, oy: 0 }, tgt = { t: new THREE.Vector3(0, 3, 0), az: .3, el: .3, d: 24, e: 0, night: 1 };
  let st = { mode: 'house' }, user = { az: 0, el: 0, z: 1 }, free = { x: 0, y: 0, w: 1, h: 1 }, pins = [], swap = 0, born = 0, pickCb = () => {};
  const VIEWS = { iso: { az: .3, el: .13, d: 25, t: [0, 3.5, 0], e: 0 }, top: { az: .001, el: 1.45, d: 25, t: [0, 3, 0], e: 0, hideRoof: 1 }, front: { az: 0, el: .04, d: 24, t: [0, 3.4, 0], e: 0 }, apart: { az: .32, el: .2, d: 32, t: [0, 5.2, 0], e: 1 } };
  function pin(p) { const e = document.createElement(p.dev ? 'button' : 'div'); e.className = p.cls || 'pin dot'; e.innerHTML = p.html || ''; if (p.aria) e.setAttribute('aria-label', p.aria); if (p.dev) e.onclick = () => pickCb(p.dev); lab.appendChild(e); return Object.assign({ e }, p); }
  function set(s) {
    const newMode = s.mode !== st.mode; st = s; if (newMode || s.reset) { user = { az: 0, el: 0, z: 1 }; }
    if (newMode) born = now;
    const v = s.mode === 'house' ? VIEWS[s.view || 'iso'] : s.mode === 'village' ? { az: s.grid ? -.5 : .0, el: s.grid ? .72 : .62, d: s.grid ? 33 : 27, t: [0, .4, 0], e: 0 } : { az: -.42, el: .2, d: 29.5, t: [.4, 4, 0], e: 0 };
    const c = Object.assign({}, v, s.cam || {}); tgt.t.set(...c.t); tgt.az = c.az; tgt.el = c.el; tgt.d = c.d; tgt.e = c.e; tgt.night = s.night || 0; tgt.hideRoof = v.hideRoof;
    if (newMode) { cur.az = tgt.az + .5; cur.el = tgt.el + .1; cur.d = tgt.d * 1.15; cur.t.copy(tgt.t); }
    house.visible = s.mode === 'house'; vill.visible = s.mode === 'village'; tow.visible = s.mode === 'towers';
    if (s.mode === 'village') U.forEach((u, i) => { const [x, z] = (s.grid ? lay.grid : lay.geo)(i); u.tx = x; u.tz = z; u.tk = s.kind ? s.kind(i) : i < 49 ? 0 : 1; u.tc.set(s.col(i)); u.ts = s.size ? s.size(i) : 1; });
    lab.innerHTML = ''; pins = (s.pins || []).map(pin); if (still) for (let i = 0; i < 90; i++) ease(.05); }
  const ease = dt => { const k = 1 - Math.exp(-dt * 4.2); cur.t.lerp(tgt.t, k); for (const n of ['az', 'el', 'd', 'e', 'night']) cur[n] += (tgt[n] - cur[n]) * k; cur.ox += (free.ox - cur.ox) * k; cur.oy += (free.oy - cur.oy) * k; };
  function resize() { const r = cv.getBoundingClientRect(), w = Math.max(2, cv.clientWidth), h = Math.max(2, cv.clientHeight); R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.setSize(w, h, false); free.W = w; free.H = h; area(free.pl || 0, free.pt || 0, free.pb || 0); }
  function area(pl, pt, pb) { Object.assign(free, { pl, pt, pb }); const w = free.W || innerWidth, h = free.H || innerHeight; free.ox = -pl / 2; free.oy = (pb - pt) / 2; free.asp = (w - pl) / (h - pt - pb); free.vh = (h - pt - pb) / h; if (!free.init) { cur.ox = free.ox; cur.oy = free.oy; free.init = 1; } }

  const v3 = new THREE.Vector3(), m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sv = new THREE.Vector3(), col = new THREE.Color(), hubP = new THREE.Vector3(), devP = new THREE.Vector3();
  let now = 0;
  function frame(dt) {
    now += dt; if (!still) ease(dt); const n = cur.night, need = st.mode === 'village' ? (st.grid ? 1.25 : 1.75) : st.mode === 'towers' ? 1.45 : 1.42;
    const fit = Math.max(1, need / free.asp) / Math.max(.55, free.vh) * .86 * user.z, sway = still || st.free ? 0 : Math.sin(now * .28) * .05, az = cur.az + user.az + sway, el = Math.min(1.5, Math.max(.02, cur.el + user.el)), d = cur.d * fit;
    cam.position.set(cur.t.x + d * Math.sin(az) * Math.cos(el), cur.t.y + d * Math.sin(el), cur.t.z + d * Math.cos(az) * Math.cos(el)); cam.lookAt(cur.t); cam.aspect = free.W / free.H; cam.setViewOffset(free.W, free.H, cur.ox, cur.oy, free.W, free.H);
    hemi.intensity = 1.5 - n * 1.02; hemi.color.set(0xffffff).lerp(col.set(0x9aa6e0), n); sun.intensity = 2.6 - n * 2.05; sun.color.set(0xfff1dd).lerp(col.set(0xa9b6ff), n);
    if (st.mode === 'house') {
      f2.position.y = H + .27 + cur.e * 2.3; roof.position.y = 2 * H + .52 + cur.e * 4.4; roof.visible = !(tgt.hideRoof);
      const pain = st.pain ? 1 : 0; lamps.forEach(l => l.intensity = (pain ? .5 : 1) * (3 + n * 17)); glass.emissiveIntensity = pain ? 0 : n * .7; alarm.intensity = st.alarm ? 28 + Math.sin(now * 6) * 22 : 0;
      const own = st.owned, foc = st.focus || [];
      for (const k in dev) { const D = dev[k], on = !own || own.includes(k), f = foc.includes(k); D.o.visible = on; D.m.emissiveIntensity = f ? .35 + .3 * Math.sin(now * 5) : 0; D.ring.material.opacity = f ? .9 - (now * .7 % 1) * .9 : 0; const s = 1 + (now * .7 % 1) * 1.6; D.ring.scale.set(s, s, s); D.ring.quaternion.copy(D.o.getWorldQuaternion(q).invert()).multiply(cam.quaternion); }
      cp.visible = !!st.cone; cp.rotation.y = Math.sin(now * .7) * .75;
      for (const k in who) who[k].visible = (st.who || []).includes(k); if (who.dog.visible) dog.position.x = -.2 + Math.sin(now * .9) * .5, dog.rotation.y = Math.cos(now * .9) > 0 ? 0 : Math.PI;
      door.rotation.y += ((st.door ? 1.15 : 0) - door.rotation.y) * Math.min(1, dt * 4);
      const wt = st.fx === 'water'; water.visible = puddle.visible = wt; if (wt) { const s = Math.min(2.1, 1.1 + (now - (st.t0 ??= now)) * .35); puddle.scale.set(s * .7, 1, s); drops.forEach((d, i) => { const p = (now * .9 + i / 16) % 1, y0 = f2.position.y - .25; d.position.set(-3.3 + (i * 37 % 10) / 7, y0 - p * p * (y0 - .1), -1 + (i * 53 % 10) / 6); }); }
      const sm = st.fx === 'smoke'; puffs.forEach((p, i) => { p.visible = sm; if (sm) { const u = (now * .22 + i / 16) % 1; p.position.set(-3.35 + Math.sin(i * 7 + u * 4) * .5 * u, 1.35 + Math.min(1.35, u * 2.6), -2.9 + u * 5); p.scale.setScalar(.35 + u * 1.5); p.material.opacity = .55 * (1 - u); } });
      dome.material.opacity += ((st.dome ? .16 : 0) - dome.material.opacity) * Math.min(1, dt * 3); domeW.material.opacity = dome.material.opacity * 1.9; dome.visible = domeW.visible = dome.material.opacity > .004;
    }
    // дохио: мэдрэгч → холбогч → утас
    const sd = st.mode === 'house' && st.signal; sig.forEach((b, i) => { b.visible = !!sd; if (!sd) return; dev[sd].o.getWorldPosition(devP); dev.hub.o.getWorldPosition(hubP); const out = v3.set(6.6, 8.6, 3), p = (now * .32 + i / 16) % 1, direct = sd === 'cam' || sd === 'hub', a = direct ? 0 : .5; if (p < a) b.position.lerpVectors(devP, hubP, p / a); else b.position.lerpVectors(direct ? devP : hubP, out, (p - a) / (1 - a)); b.position.y += Math.sin(p < a ? p / a * Math.PI : 0) * .5; });
    if (st.mode === 'village') { const k = still ? 1 : 1 - Math.exp(-dt * 5); U.forEach((u, i) => { const kk = k * (.45 + (i % 10) / 18); u.x += (u.tx - u.x) * kk; u.z += (u.tz - u.z) * kk; u.k += (u.tk - u.k) * kk; u.s += (u.ts - u.s) * kk; u.c.lerp(u.tc, kk);
        const a = Math.max(.001, 1 - u.k) * u.s, b = Math.max(.001, u.k) * u.s, put = (o, s, dk) => { o.setMatrixAt(i, m4.compose(v3.set(u.x, 0, u.z), q.identity(), sv.setScalar(s))); o.setColorAt(i, col.copy(u.c).multiplyScalar(dk)); }; put(I.hb, a, 1); put(I.hr, a, .62); put(I.gb, b, 1); put(I.gr, b, .74); });
      for (const kx in I) { I[kx].instanceMatrix.needsUpdate = true; I[kx].instanceColor.needsUpdate = true; }
      const g = st.grid; plate.scale.set(g ? 9.4 : 6, 1, g ? 9.4 : 6); plate.position.x = g ? 0 : -6.4; plate2.visible = !g; plate2.scale.set(6, 1, 6); plate2.position.x = 5.6 + .6; for (const kx in I) { I[kx].material.emissive.set(0xffffff); I[kx].material.emissiveIntensity = 0; } }
    if (st.mode === 'towers') T.forEach((t, i) => { const g = still ? 1 : Math.min(1, Math.max(0, (now - born - .2 - i * .13) * 1.6)); t.g.scale.y = .001 + (1 - (1 - g) ** 3); });
    sc.updateMatrixWorld(); cam.updateMatrixWorld();
    for (const p of pins) { if (p.dev) { dev[p.dev].o.getWorldPosition(v3); v3.y += p.dy ?? ({ smoke: -.35, gas: 0, water: .45, cam: .45, hub: .1 }[p.dev] ?? .55); p.e.style.display = dev[p.dev].o.visible ? '' : 'none'; } else if (p.tower != null) v3.set((p.tower - 4) * 1.5, T[p.tower].h * T[p.tower].g.scale.y + 1.15, 0); else v3.set(...p.at); if (p.signalEnd) v3.set(6.6, 8.6, 3); v3.project(cam); p.e.style.transform = `translate(${(v3.x + 1) / 2 * free.W}px,${(1 - v3.y) / 2 * free.H}px) translate(-50%,-50%)`; }
    R.render(sc, cam);
  }
  // эргүүлэх, томруулах, товших
  let dn = null; const rc = new THREE.Raycaster();
  cv.addEventListener('pointerdown', e => { dn = { x: e.clientX, y: e.clientY, az: user.az, el: user.el, m: 0 }; cv.setPointerCapture(e.pointerId); cv.classList.add('drag'); });
  cv.addEventListener('pointermove', e => { if (!dn) return; const dx = e.clientX - dn.x, dy = e.clientY - dn.y; dn.m = Math.max(dn.m, Math.hypot(dx, dy)); user.az = dn.az - dx * .006; user.el = dn.el + dy * .005; });
  const upx = e => { if (dn && dn.m < 5 && e.type === 'pointerup' && st.mode === 'house') { const r = cv.getBoundingClientRect(); rc.setFromCamera({ x: (e.clientX - r.left) / r.width * 2 - 1, y: 1 - (e.clientY - r.top) / r.height * 2 }, cam); const h = rc.intersectObjects(Object.values(dev).filter(d => d.o.visible).map(d => d.o), true)[0]; if (h) pickCb(h.object.userData.dev); } dn = null; cv.classList.remove('drag'); };
  cv.addEventListener('pointerup', upx); cv.addEventListener('pointercancel', upx);
  cv.addEventListener('wheel', e => { if (st.free || e.ctrlKey) { e.preventDefault(); user.z = Math.min(1.5, Math.max(.4, user.z * (1 + e.deltaY * .001))); } }, { passive: false });
  let last = performance.now(), paused = false; const loop = t => { if (!paused) { const dt = Math.min(.05, (t - last) / 1000); last = t; frame(dt); } else last = t; requestAnimationFrame(loop); };
  addEventListener('resize', resize); resize(); requestAnimationFrame(loop);
  return { ok: true, set, area, resize, pick: f => pickCb = f, pause: v => paused = v, step: (n = 1, dt = .05) => { for (let i = 0; i < n; i++) { ease(dt); } frame(dt); }, towers: T };
})();
