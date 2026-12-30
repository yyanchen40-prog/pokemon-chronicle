// Three.js WebGL 3D Multi-Stream Particle Helix (CGTN Hero #container equivalent)
// Renders 4 intertwined glowing particle streams across 9 Pokémon Generations (1996-2026),
// plus ambient starfield dust, central temporal spine, and 3D->2D projected milestone markers.

window.initHero3D = function (canvasContainerId, labelsContainerId, getLangFn) {
  const container = document.getElementById(canvasContainerId);
  const labelsEl = document.getElementById(labelsContainerId);
  if (!container || typeof THREE === "undefined") return null;

  let width = container.clientWidth || window.innerWidth;
  let height = container.clientHeight || window.innerHeight;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x050608, 0.018);

  const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 300);
  const getBaseCameraZ = () => (width < 640 ? 64 : width < 960 ? 44 : 34);
  camera.position.set(0, 3.5, getBaseCameraZ());

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  container.innerHTML = "";
  container.appendChild(renderer.domElement);

  // Create soft radial glow sprite texture via offscreen canvas (zero external texture load needed)
  function makeGlowTexture() {
    const c = document.createElement("canvas");
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext("2d");
    const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, "rgba(255,255,255,1)");
    grad.addColorStop(0.28, "rgba(255,255,255,0.82)");
    grad.addColorStop(0.65, "rgba(255,255,255,0.2)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    return tex;
  }
  const glowTex = makeGlowTexture();

  const rootGroup = new THREE.Group();
  scene.add(rootGroup);

  // 4 Ecosystem Streams matching CHRONICLE_DATA.hero3D.streams
  const streamConfigs = [
    { color: 0xf59e0b, phase: 0, ampBase: 3.1, count: 1050, growthProfile: [1.0, 0.85, 0.65, 0.72, 0.65, 0.7, 0.72, 0.94, 0.96] },   // Core RPG
    { color: 0xef4444, phase: Math.PI * 0.5, ampBase: 2.8, count: 1050, growthProfile: [0.4, 0.75, 0.5, 0.55, 0.6, 0.65, 0.7, 1.15, 1.45] }, // TCG Boom
    { color: 0x14b8a6, phase: Math.PI, ampBase: 2.5, count: 850, growthProfile: [0.35, 0.95, 0.8, 0.82, 0.78, 0.85, 0.9, 1.0, 1.05] },      // Anime & Culture
    { color: 0x3b82f6, phase: Math.PI * 1.5, ampBase: 3.4, count: 950, growthProfile: [0.1, 0.15, 0.2, 0.55, 0.65, 0.8, 1.4, 1.25, 1.35] }   // Online & Mobile AR
  ];

  const xSpan = 36; // -18 to +18 across 9 generations
  const streamSystems = [];

  function sampleGrowth(profile, t) {
    const idx = t * (profile.length - 1);
    const i0 = Math.floor(idx);
    const i1 = Math.min(profile.length - 1, i0 + 1);
    const f = idx - i0;
    return profile[i0] * (1 - f) + profile[i1] * f;
  }

  streamConfigs.forEach((cfg, sIdx) => {
    const positions = new Float32Array(cfg.count * 3);
    const baseData = new Float32Array(cfg.count * 4); // t, radialJitter, angleJitter, speed
    const colors = new Float32Array(cfg.count * 3);
    const baseColor = new THREE.Color(cfg.color);

    for (let i = 0; i < cfg.count; i++) {
      const t = Math.random();
      const density = sampleGrowth(cfg.growthProfile, t);
      const rJitter = (Math.random() - 0.5) * 1.55 * density;
      const aJitter = (Math.random() - 0.5) * 0.65;
      const speed = 0.035 + Math.random() * 0.045;

      baseData[i * 4] = t;
      baseData[i * 4 + 1] = rJitter;
      baseData[i * 4 + 2] = aJitter;
      baseData[i * 4 + 3] = speed;

      const x = (t - 0.5) * xSpan;
      const angle = t * Math.PI * 4.2 + cfg.phase + aJitter;
      const radius = cfg.ampBase * (0.45 + 0.75 * density) + rJitter;
      positions[i * 3] = x;
      positions[i * 3 + 1] = Math.sin(angle) * radius;
      positions[i * 3 + 2] = Math.cos(angle) * radius;

      const bright = 0.72 + Math.random() * 0.35;
      colors[i * 3] = Math.min(1, baseColor.r * bright);
      colors[i * 3 + 1] = Math.min(1, baseColor.g * bright);
      colors[i * 3 + 2] = Math.min(1, baseColor.b * bright);
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: sIdx === 0 || sIdx === 1 ? 0.38 : 0.33,
      map: glowTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.88,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    const pts = new THREE.Points(geo, mat);
    rootGroup.add(pts);
    streamSystems.push({ pts, geo, cfg, baseData });
  });

  // Subtle ambient starfield dust
  const dustCount = 550;
  const dustPos = new Float32Array(dustCount * 3);
  for (let i = 0; i < dustCount; i++) {
    dustPos[i * 3] = (Math.random() - 0.5) * 75;
    dustPos[i * 3 + 1] = (Math.random() - 0.5) * 38;
    dustPos[i * 3 + 2] = (Math.random() - 0.5) * 40 - 6;
  }
  const dustGeo = new THREE.BufferGeometry();
  dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({
    size: 0.19,
    map: glowTex,
    color: 0x94a3b8,
    transparent: true,
    opacity: 0.35,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });
  const dustPoints = new THREE.Points(dustGeo, dustMat);
  scene.add(dustPoints);

  // Central luminous timeline axis + 9 Generation Anchor Nodes
  const spineGeo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(-xSpan * 0.52, 0, 0),
    new THREE.Vector3(xSpan * 0.52, 0, 0)
  ]);
  const spineMat = new THREE.LineBasicMaterial({ color: 0x334155, transparent: true, opacity: 0.55 });
  rootGroup.add(new THREE.Line(spineGeo, spineMat));

  const milestones = (window.CHRONICLE_DATA && window.CHRONICLE_DATA.hero3D.milestones) || [];
  const anchorNodes = [];
  if (labelsEl) labelsEl.innerHTML = "";

  milestones.forEach((m, idx) => {
    const t = milestones.length > 1 ? idx / (milestones.length - 1) : 0.5;
    const x = (t - 0.5) * xSpan;
    const yOffset = (idx % 2 === 0 ? 1 : -1) * (4.9 + (idx % 3) * 0.55);

    // Glowing ring node on axis
    const nodeGeo = new THREE.SphereGeometry(0.22, 12, 12);
    const nodeMat = new THREE.MeshBasicMaterial({ color: idx === 0 || idx === 8 ? 0xf59e0b : 0xe2e8f0 });
    const mesh = new THREE.Mesh(nodeGeo, nodeMat);
    mesh.position.set(x, 0, 0);
    rootGroup.add(mesh);

    // Vertical tick line to label anchor
    const tickGeo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(x, 0, 0),
      new THREE.Vector3(x, yOffset * 0.78, 0)
    ]);
    const tickMat = new THREE.LineBasicMaterial({ color: 0x475569, transparent: true, opacity: 0.42 });
    rootGroup.add(new THREE.Line(tickGeo, tickMat));

    let domTag = null;
    if (labelsEl) {
      domTag = document.createElement("div");
      domTag.className = "hero-3d-label" + (idx === 0 || idx === 8 ? " is-key" : "");
      labelsEl.appendChild(domTag);
    }
    anchorNodes.push({
      data: m,
      anchorVec: new THREE.Vector3(x, yOffset, 0),
      domTag
    });
  });

  function refreshLabelText() {
    const lang = typeof getLangFn === "function" ? getLangFn() : "zh";
    anchorNodes.forEach((n) => {
      if (!n.domTag) return;
      n.domTag.innerHTML =
        `<span class="g-yr">${n.data.gen} · ${n.data.year}</span>` +
        `<span class="g-nm">${n.data[lang] || n.data.zh}</span>`;
    });
  }
  refreshLabelText();

  // Interactive mouse tilt + mobile WeChat single-finger touch rotation + scroll drift
  let targetRotX = 0.08;
  let targetRotY = -0.12;
  let scrollProgress = 0;

  function updateTiltFromPoint(clientX, clientY) {
    const nx = (clientX / Math.max(1, window.innerWidth)) * 2 - 1;
    const ny = (clientY / Math.max(1, window.innerHeight)) * 2 - 1;
    targetRotY = nx * 0.34;
    targetRotX = -ny * 0.18 + 0.06;
  }

  function onPointerMove(e) {
    updateTiltFromPoint(e.clientX, e.clientY);
  }
  function onTouchMove(e) {
    if (e.touches && e.touches.length > 0) {
      updateTiltFromPoint(e.touches[0].clientX, e.touches[0].clientY);
    }
  }
  window.addEventListener("mousemove", onPointerMove, { passive: true });
  container.parentElement.addEventListener("touchmove", onTouchMove, { passive: true });

  function onScroll() {
    const maxH = window.innerHeight * 1.2;
    scrollProgress = Math.min(1, Math.max(0, window.scrollY / maxH));
  }
  window.addEventListener("scroll", onScroll, { passive: true });

  let rafId = null;
  const clock = new THREE.Clock();
  const tempVec = new THREE.Vector3();

  function animate() {
    rafId = requestAnimationFrame(animate);
    // Skip heavy GPU work when scrolled far past hero
    if (window.scrollY > window.innerHeight * 1.8) return;

    const elapsed = clock.getElapsedTime();

    // Animate particle flow along the 30-year helix
    streamSystems.forEach((sys) => {
      const posArr = sys.geo.attributes.position.array;
      const bd = sys.baseData;
      const count = sys.cfg.count;
      for (let i = 0; i < count; i++) {
        let t = (bd[i * 4] + elapsed * bd[i * 4 + 3] * 0.32) % 1;
        const rJitter = bd[i * 4 + 1];
        const aJitter = bd[i * 4 + 2];
        const density = sampleGrowth(sys.cfg.growthProfile, t);

        const x = (t - 0.5) * xSpan;
        const angle = t * Math.PI * 4.2 + sys.cfg.phase + aJitter - elapsed * 0.42;
        const radius = sys.cfg.ampBase * (0.45 + 0.75 * density) + rJitter;

        posArr[i * 3] = x;
        posArr[i * 3 + 1] = Math.sin(angle) * radius;
        posArr[i * 3 + 2] = Math.cos(angle) * radius;
      }
      sys.geo.attributes.position.needsUpdate = true;
    });

    rootGroup.rotation.y += (targetRotY - rootGroup.rotation.y) * 0.05;
    rootGroup.rotation.x += (targetRotX + scrollProgress * 0.25 - rootGroup.rotation.x) * 0.05;
    camera.position.z = getBaseCameraZ() - scrollProgress * 6;
    dustPoints.rotation.y = elapsed * 0.02;

    renderer.render(scene, camera);

    // Project 3D generation anchors to 2D HUD overlays (declutter odd intermediate tags on narrow phones)
    const isNarrowMobile = width < 640;
    const mobileKeepSet = { 0: true, 3: true, 5: true, 8: true };
    anchorNodes.forEach((n, idx) => {
      if (!n.domTag) return;
      if (isNarrowMobile && !mobileKeepSet[idx]) {
        n.domTag.style.opacity = "0";
        return;
      }
      tempVec.copy(n.anchorVec);
      tempVec.applyMatrix4(rootGroup.matrixWorld);
      tempVec.project(camera);

      if (tempVec.z > 1) {
        n.domTag.style.opacity = "0";
        return;
      }
      let px = (tempVec.x * 0.5 + 0.5) * width;
      const py = (-tempVec.y * 0.5 + 0.5) * height;
      if (isNarrowMobile) {
        // Keep labels strictly inside mobile viewport bounds with zero edge clipping
        px = Math.max(66, Math.min(width - 66, px));
      }
      const margin = isNarrowMobile ? 12 : 40;
      const edgeFade = px < margin || px > width - margin ? 0.15 : 1;
      n.domTag.style.opacity = String(edgeFade * (1 - scrollProgress * 0.85));
      n.domTag.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) translate(-50%, -50%)`;
    });
  }
  animate();

  function onResize() {
    width = container.clientWidth || window.innerWidth;
    height = container.clientHeight || window.innerHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }
  window.addEventListener("resize", onResize);

  return {
    refreshLabelText,
    dispose() {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
    }
  };
};
