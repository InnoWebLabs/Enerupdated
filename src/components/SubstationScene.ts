import * as THREE from 'three';

const ORANGE = 0xff6a2b;
const CYAN = 0x5fd4ff;

/** Draws the HT line → switchgear → transformer → LT panel → factory chain. Returns a cleanup function. */
export function mountSubstation(host: HTMLElement, onStage: (stage: number) => void) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 1, 400);
  const model = new THREE.Group();
  scene.add(model);

  scene.add(new THREE.HemisphereLight(0xbfdcff, 0x0b1a33, 1.6));
  const sun = new THREE.DirectionalLight(0xffffff, 1.8);
  sun.position.set(8, 16, 12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 14, bottom: -14, far: 60 });
  scene.add(sun);
  const rim = new THREE.DirectionalLight(ORANGE, 1.4);
  rim.position.set(-14, 6, -10);
  scene.add(rim);

  const mat = (color: number, extra: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ color, metalness: 0.45, roughness: 0.45, ...extra });
  const steel = mat(0x8fa6c4);
  const body = mat(0x31527f);
  const light = mat(0xc9d6e8);
  const ceramic = mat(0xc9461c, { metalness: 0.1 });
  const concrete = mat(0x1b3155, { metalness: 0.1, roughness: 0.9 });
  // Soft round glow, drawn once and reused for every halo, spark and dust mote.
  const dot = document.createElement('canvas');
  dot.width = dot.height = 64;
  const ctx = dot.getContext('2d')!;
  const fade = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  fade.addColorStop(0, 'rgba(255,255,255,1)');
  fade.addColorStop(0.25, 'rgba(255,255,255,0.55)');
  fade.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 64, 64);
  const glowMap = new THREE.CanvasTexture(dot);
  const additive = { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false };
  const halo = (color: number, size: number, opacity: number) => {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowMap, color, opacity, ...additive }));
    sprite.scale.setScalar(size);
    return sprite;
  };

  // Each stage has its own group, lamp and outline so it can light up when current arrives.
  const stageX = [-12, -6, 0, 6.2, 12.5];
  const stages = stageX.map(() => {
    const group = new THREE.Group();
    model.add(group);
    const edge = new THREE.LineBasicMaterial({ color: CYAN, transparent: true, opacity: 0.35 });
    const lamp = mat(0x223a5c, { emissive: ORANGE, emissiveIntensity: 0.15 });
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(2.9, 3.15, 64),
      new THREE.MeshBasicMaterial({ color: ORANGE, opacity: 0, side: THREE.DoubleSide, ...additive }),
    );
    ring.rotation.x = -Math.PI / 2;
    const aura = halo(ORANGE, 9, 0);
    aura.position.y = 2;
    group.add(ring, aura);
    return { group, edge, lamp, ring, aura, power: 0 };
  });
  const lamps = stages.map((st) => st.lamp);
  let current = 0;

  const add = (geo: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number, outline = false) => {
    const mesh = new THREE.Mesh(geo, m);
    mesh.position.set(x, y, z);
    mesh.castShadow = mesh.receiveShadow = true;
    if (outline) mesh.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), stages[current].edge));
    // Positions are written in model space; shift them into the stage group.
    mesh.position.x -= stageX[current];
    stages[current].group.position.x = stageX[current];
    stages[current].group.add(mesh);
    return mesh;
  };
  const box = (w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number, outline = false) =>
    add(new THREE.BoxGeometry(w, h, d), m, x, y, z, outline);
  const cyl = (r: number, h: number, m: THREE.Material, x: number, y: number, z: number) =>
    add(new THREE.CylinderGeometry(r, r, h, 16), m, x, y, z);
  const insulator = (x: number, y: number, z: number) => {
    cyl(0.09, 0.8, ceramic, x, y + 0.4, z);
    [0.2, 0.4, 0.6].forEach((o) => cyl(0.22, 0.07, ceramic, x, y + o, z));
  };

  const pads = stageX;
  pads.forEach((x, i) => {
    current = i;
    box(4.6, 0.3, 5.4, concrete, x, 0.15, 0, true);
    box(3.6, 0.06, 0.16, lamps[i], x, 0.33, 2.4);
    stages[i].ring.position.y = 0.34;
  });

  // HT incoming gantry, cross-braced like a real lattice mast
  current = 0;
  [-2, 2].forEach((z) => {
    for (let y = 0.9; y < 5.8; y += 1.2) {
      [-1, 1].forEach((dir) => (box(0.06, 1.5, 0.06, steel, pads[0], y + 0.3, z).rotation.z = dir * 0.65));
    }
  });
  [-2, 2].forEach((z) => {
    box(0.25, 6.4, 0.25, steel, pads[0], 3.4, z);
    for (let y = 1.2; y < 6; y += 1.2) box(0.9, 0.08, 0.08, steel, pads[0], y, z);
  });
  box(0.3, 0.3, 4.6, steel, pads[0], 6.5, 0);
  [-1.2, 0, 1.2].forEach((z) => insulator(pads[0], 6.6, z));

  // HT switchgear
  current = 1;
  box(2.4, 2.6, 3.8, light, pads[1], 1.6, 0, true);
  [-1.2, 0, 1.2].forEach((z) => {
    insulator(pads[1], 2.9, z);
    box(0.06, 0.9, 0.8, body, pads[1] + 1.22, 2, z);
    box(0.08, 0.14, 0.14, lamps[1], pads[1] + 1.24, 2.65, z);
  });

  // Transformer
  current = 2;
  [-1, 1].forEach((side) => [-0.7, 0.7].forEach((x) => {
    const fan = add(new THREE.TorusGeometry(0.34, 0.06, 8, 24), steel, x, 0.75, side * 2.22);
    fan.castShadow = false;
  }));
  box(2.6, 2.8, 2.8, body, 0, 1.9, 0, true);
  for (let x = -1; x <= 1; x += 0.33) {
    box(0.1, 2.2, 0.75, steel, x, 1.8, 1.8);
    box(0.1, 2.2, 0.75, steel, x, 1.8, -1.8);
  }
  [-0.9, 0, 0.9].forEach((z) => insulator(0, 3.3, z));
  const tank = cyl(0.42, 2.4, steel, -1.15, 4.1, 0);
  tank.rotation.x = Math.PI / 2;
  box(0.1, 0.35, 1.1, lamps[2], 1.34, 2.5, 0);

  // LT panel line-up
  current = 3;
  // Cubicles sit side by side with their doors towards the viewer.
  [-1.65, -0.55, 0.55, 1.65].forEach((o) => {
    const x = pads[3] + o;
    box(1.06, 3.2, 2.5, light, x, 1.9, 0, true);
    box(0.7, 0.55, 0.05, body, x, 2.75, 1.27);
    [-0.22, 0, 0.22].forEach((d) => box(0.11, 0.11, 0.08, lamps[3], x + d, 2.2, 1.28));
    box(0.34, 0.34, 0.06, body, x, 1.55, 1.28);
    box(0.08, 0.45, 0.08, body, x + 0.36, 1.5, 1.29);
    box(0.8, 0.06, 0.05, body, x, 0.85, 1.27);
  });

  // Factory with saw-tooth roof
  current = 4;
  cyl(0.28, 2.6, steel, pads[4] + 1.4, 4.2, -1.4);
  cyl(0.34, 0.18, ceramic, pads[4] + 1.4, 5.5, -1.4);
  box(3.8, 2.8, 4.4, body, pads[4], 1.7, 0, true);
  const tooth = new THREE.Shape().moveTo(0, 0).lineTo(1.26, 0).lineTo(0, 0.9).lineTo(0, 0);
  const roof = new THREE.ExtrudeGeometry(tooth, { depth: 4.4, bevelEnabled: false });
  [0, 1.27, 2.54].forEach((o) => add(roof, steel, pads[4] - 1.9 + o, 3.1, -2.2, true));
  for (let x = -1.2; x <= 1.2; x += 0.8) {
    box(0.5, 0.6, 0.05, lamps[4], pads[4] + x, 2.2, 2.22);
    box(0.5, 0.6, 0.05, lamps[4], pads[4] + x, 1.1, 2.22);
  }

  const grid = new THREE.GridHelper(80, 50, CYAN, CYAN);
  const gridMat = grid.material as THREE.Material;
  gridMat.transparent = true;
  gridMat.opacity = 0.1;
  model.add(grid);

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 30), new THREE.ShadowMaterial({ opacity: 0.35 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.01;
  floor.receiveShadow = true;
  model.add(floor);

  const motes = new Float32Array(240 * 3).map((_, i) => {
    const r = Math.random();
    return i % 3 === 0 ? (r - 0.5) * 40 : i % 3 === 1 ? r * 11 : (r - 0.5) * 16;
  });
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute('position', new THREE.BufferAttribute(motes, 3));
  const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ map: glowMap, color: CYAN, size: 0.28, opacity: 0.6, ...additive }));
  model.add(dust);

  // Cables, one per hop, three phases each, with pulses of current running along them.
  const v = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
  const hops: [THREE.Vector3, THREE.Vector3, number][] = [
    [v(-12, 7.4, 0), v(-6, 3.7, 0), 4.4],
    [v(-6, 3.7, 0), v(0, 4.1, 0), 5.4],
    [v(0, 4.1, 0), v(6.2, 3.5, 0), 5.4],
    [v(6.2, 3.5, 0), v(11.4, 3.4, 0), 5],
  ];
  const wire = mat(0x6f8bb5, { emissive: CYAN, emissiveIntensity: 0.5 });
  const wireGlow = new THREE.MeshBasicMaterial({ color: CYAN, opacity: 0.09, ...additive });
  const TAIL = 9;
  const pulses: { sparks: THREE.Sprite[]; curve: THREE.Curve<THREE.Vector3>; hop: number; phase: number }[] = [];
  hops.forEach(([from, to, peak], hop) => {
    [-1.1, 0, 1.1].forEach((z, phase) => {
      const offset = v(0, 0, z);
      const curve = new THREE.QuadraticBezierCurve3(
        from.clone().add(offset),
        v((from.x + to.x) / 2, peak, z),
        to.clone().add(offset),
      );
      model.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.035, 6), wire));
      model.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 32, 0.14, 8), wireGlow));
      // A bright head with a shrinking, fading tail.
      const sparks = Array.from({ length: TAIL }, (_, i) => {
        const k = 1 - i / TAIL;
        const spark = halo(i === 0 ? 0xfff1dc : ORANGE, 0.25 + k * (i === 0 ? 1 : 0.55), k);
        model.add(spark);
        return spark;
      });
      pulses.push({ sparks, curve, hop, phase });
    });
  });

  const pointer = { x: 0, y: 0 };
  const onPointer = (e: PointerEvent) => {
    pointer.x = e.clientX / window.innerWidth - 0.5;
    pointer.y = e.clientY / window.innerHeight - 0.5;
  };
  window.addEventListener('pointermove', onPointer);

  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let stage = -1;
  let born = -1;
  let follow = false;
  let focus = 0;
  let yaw = -0.42;
  let pitch = 0;

  const draw = (ms: number) => {
    const t = still ? 0 : ms / 1000;
    if (born < 0) born = t * 1.3;
    const active = Math.floor((t / 1.4) % 5);
    if (active !== stage) {
      stage = active;
      onStage(stage);
    }
    stages.forEach((st, i) => {
      st.power += ((i === stage ? 1 : 0) - st.power) * 0.08;
      st.lamp.emissiveIntensity = 0.25 + st.power * 3;
      st.edge.color.setHex(CYAN).lerp(new THREE.Color(ORANGE), st.power);
      st.edge.opacity = 0.35 + st.power * 0.65;
      (st.ring.material as THREE.MeshBasicMaterial).opacity = st.power * 0.9;
      st.ring.scale.setScalar(0.8 + st.power * 0.2);
      st.aura.material.opacity = st.power * 0.28;
      // Equipment rises into place on load, then the energised one lifts slightly.
      const intro = still ? 1 : Math.min(1, Math.max(0, t * 1.3 - i * 0.18 - born));
      st.group.position.y = (1 - (1 - intro) ** 3 - 1) * 7 + st.power * 0.35;
    });
    pulses.forEach(({ sparks, curve, hop, phase }) => {
      const head = (t / 1.4 + phase * 0.12 - hop * 0.2 + 1) % 1;
      sparks.forEach((spark, i) => {
        spark.visible = head - i * 0.022 >= 0;
        spark.position.copy(curve.getPoint(Math.max(0, head - i * 0.022)));
      });
    });
    dust.position.y = Math.sin(t * 0.4) * 0.3;
    dust.rotation.y = Math.sin(t * 0.05) * 0.15;

    yaw += (-0.42 + Math.sin(t * 0.18) * 0.1 + pointer.x * 0.35 - yaw) * 0.04;
    pitch += (pointer.y * 0.12 - pitch) * 0.04;
    model.rotation.y = still ? -0.42 : yaw;
    model.rotation.x = still ? 0 : pitch;
    // On narrow screens the chain is shown close up and the view travels with the current.
    focus += ((follow ? THREE.MathUtils.clamp(stageX[stage], -8, 8.5) : 0) - focus) * 0.035;
    model.position.set(-focus * Math.cos(model.rotation.y), 0, focus * Math.sin(model.rotation.y));
    renderer.render(scene, camera);
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    follow = !still && camera.aspect < 1.6;
    // Pull back far enough for the whole chain to fit the host's width and height.
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const distance = Math.max((follow ? 9 : 18.6) / (tan * camera.aspect), 5.5 / tan);
    camera.position.set(0, 3 + distance * 0.26, distance);
    camera.lookAt(0, 3.1, 0);
    camera.updateProjectionMatrix();
    if (still) draw(0);
  };
  const resizer = new ResizeObserver(resize);
  resizer.observe(host);
  resize();

  // Only animate while on screen.
  const watcher = new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting && !still ? draw : null);
  });
  watcher.observe(host);
  if (still) draw(0);

  return () => {
    renderer.setAnimationLoop(null);
    resizer.disconnect();
    watcher.disconnect();
    window.removeEventListener('pointermove', onPointer);
    scene.traverse((o) => {
      const mesh = o as THREE.Mesh;
      mesh.geometry?.dispose();
      [mesh.material].flat().forEach((m) => m?.dispose());
    });
    glowMap.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
  };
}
