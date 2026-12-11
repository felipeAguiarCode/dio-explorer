import * as THREE from '../assets/vendor/three/three.module.min.js';
import { GLTFLoader } from '../assets/vendor/three/GLTFLoader.js';
import { RoomEnvironment } from '../assets/vendor/three/RoomEnvironment.js';

// The poster stays visible until the first successful frame, including without WebGL.
const target = document.getElementById('heroCharacter');
const stage = target?.querySelector('.ahc-stage');

async function init() {
  if (!stage) return;
  window.__hero3d = 'loading';
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    window.__hero3d = 'fallback';
    return;
  }

  let model;
  try {
    const gltf = await new GLTFLoader().loadAsync(new URL('../assets/3d/eve/eve.glb', import.meta.url).href);
    model = gltf.scene;
  } catch {
    renderer.dispose();
    window.__hero3d = 'fallback';
    return;
  }

  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;
  const canvas = renderer.domElement;
  canvas.setAttribute('aria-hidden', 'true');
  stage.appendChild(canvas);

  const scene = new THREE.Scene();
  const room = new RoomEnvironment();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  scene.environmentIntensity = 0.8;
  room.dispose();
  pmrem.dispose();
  scene.add(new THREE.HemisphereLight(0xe9f8ff, 0x34304b, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 2);
  key.position.set(-3, 5, 4);
  scene.add(key);
  const fill = new THREE.DirectionalLight(0xb4e7ff, 0.7);
  fill.position.set(4, 1, -1);
  scene.add(fill);

  const pivot = new THREE.Group();
  pivot.add(model);
  pivot.rotation.y = -0.2;
  scene.add(pivot);
  const eyes = [];
  model.traverse(node => {
    if (node.name.startsWith('Eve_Eye_')) eyes.push({ node, scale: node.scale.y });
  });
  // The baked model is 3.6 units tall. Leave room for the floating CSS animation.
  const camera = new THREE.OrthographicCamera(-2.275, 2.275, 2.275, -2.275, 0.1, 30);
  camera.position.set(0, 0.28, 9);
  camera.lookAt(0, 0, 0);

  let raf = 0, visible = true, disposed = false, contextLost = false;
  let desiredX = 0, desiredY = 0, virtualTime = 0, lastTime = 0;
  function render() { renderer.render(scene, camera); }
  function stop() { cancelAnimationFrame(raf); raf = 0; lastTime = 0; }
  function canAnimate() { return !disposed && !contextLost && visible && !document.hidden && !motion.matches; }
  function frame(now) {
    raf = 0;
    if (!canAnimate()) return;
    const delta = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0;
    lastTime = now;
    virtualTime += delta;
    const ease = 1 - Math.exp(-5 * delta);
    pivot.rotation.y += (-0.2 + desiredX + Math.sin(virtualTime * 0.7) * 0.055 - pivot.rotation.y) * ease;
    pivot.rotation.x += (desiredY - pivot.rotation.x) * ease;
    // A short blink every 4.8 virtual seconds; the clock pauses offscreen.
    const blinkTime = virtualTime % 4.8;
    const blink = blinkTime > 4.55 ? Math.max(0.08, Math.abs((blinkTime - 4.675) / 0.125)) : 1;
    for (const eye of eyes) eye.node.scale.y = eye.scale * blink;
    render();
    raf = requestAnimationFrame(frame);
  }
  function syncMotion() {
    stop();
    target.classList.toggle('is-paused', !canAnimate());
    if (motion.matches) {
      pivot.rotation.set(0, -0.2, 0);
      for (const eye of eyes) eye.node.scale.y = eye.scale;
      if (!disposed && !contextLost) render();
    }
    if (canAnimate()) raf = requestAnimationFrame(frame);
  }
  function resize() {
    if (disposed || contextLost) return;
    const width = Math.max(1, Math.round(stage.clientWidth));
    renderer.setSize(width, width, false);
    render();
  }
  function pointer(event) {
    if (!canAnimate() || event.pointerType === 'touch') return;
    desiredX = (event.clientX / innerWidth - 0.5) * 0.28;
    desiredY = (event.clientY / innerHeight - 0.5) * 0.08;
  }
  const resizeObserver = new ResizeObserver(resize);
  const intersectionObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncMotion();
  });
  function lost(event) {
    event.preventDefault();
    contextLost = true;
    target.classList.remove('is-ready');
    window.__hero3d = 'fallback';
    syncMotion();
  }
  function restored() {
    contextLost = false;
    resize();
    target.classList.add('is-ready');
    window.__hero3d = 'ready';
    syncMotion();
  }
  function pageHide(event) {
    stop();
    if (event.persisted) return;
    disposed = true;
    resizeObserver.disconnect();
    intersectionObserver.disconnect();
    motion.removeEventListener('change', syncMotion);
    document.removeEventListener('visibilitychange', syncMotion);
    removeEventListener('pointermove', pointer);
    removeEventListener('pagehide', pageHide);
    removeEventListener('pageshow', syncMotion);
    canvas.removeEventListener('webglcontextlost', lost);
    canvas.removeEventListener('webglcontextrestored', restored);
    const materials = new Set(), textures = new Set();
    model.traverse(node => {
      node.geometry?.dispose();
      if (node.material) for (const material of [node.material].flat()) materials.add(material);
    });
    for (const material of materials) {
      for (const value of Object.values(material)) if (value?.isTexture) textures.add(value);
      material.dispose();
    }
    for (const texture of textures) texture.dispose();
    environment.dispose();
    renderer.dispose();
  }

  resize();
  target.classList.add('is-ready');
  window.__hero3d = 'ready';
  resizeObserver.observe(stage);
  intersectionObserver.observe(target);
  motion.addEventListener('change', syncMotion);
  document.addEventListener('visibilitychange', syncMotion);
  addEventListener('pointermove', pointer, { passive: true });
  addEventListener('pagehide', pageHide);
  addEventListener('pageshow', syncMotion);
  canvas.addEventListener('webglcontextlost', lost);
  canvas.addEventListener('webglcontextrestored', restored);
  syncMotion();
}

init().catch(() => {
  target?.classList.remove('is-ready');
  window.__hero3d = 'fallback';
});
