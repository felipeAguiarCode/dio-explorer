import * as THREE from '../assets/vendor/three/three.module.min.js';
import { GLTFLoader } from '../assets/vendor/three/GLTFLoader.js';
import { RoomEnvironment } from '../assets/vendor/three/RoomEnvironment.js';
import { createEvePerformance } from './hero-robot-performance.js?v=eve-reactive-2';
import { getEveAttention } from './hero-robot-motion.js?v=eve-reactive-2';

// The poster stays visible until the first successful frame, including without WebGL.
const target = document.getElementById('heroCharacter');
const stage = target?.querySelector('.ahc-stage');
const interact = document.getElementById('eveInteract');
export let heroPerformance = null;

export async function initEve(onReady, onFallback) {
  if (!stage) return;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch {
    onFallback();
    return;
  }

  let model;
  try {
    const gltf = await new GLTFLoader().loadAsync(new URL('../assets/3d/eve/eve.glb?v=eve-reactive-2', import.meta.url).href);
    model = gltf.scene;
  } catch {
    renderer.dispose();
    onFallback();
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
  const seed = crypto.getRandomValues(new Uint32Array(1))[0];
  heroPerformance = createEvePerformance(model, pivot, seed);
  heroPerformance.reset();
  // The baked model is 3.6 units tall. Leave room for the floating CSS animation.
  const camera = new THREE.OrthographicCamera(-2.275, 2.275, 2.275, -2.275, 0.1, 30);
  camera.position.set(0, 0.28, 9);
  camera.lookAt(0, 0, 0);

  let raf = 0, playing = false, disposed = false, contextLost = false;
  let lastTime = 0, lastGreeting = -Infinity, clickIndex = 0;
  let desired = { x: 0, y: 0, near: 0 }, attention = { x: 0, y: 0, near: 0 };
  const bounds = new THREE.Box3();
  function render() { renderer.render(scene, camera); }
  function stop() { cancelAnimationFrame(raf); raf = 0; lastTime = 0; }
  function canAnimate() { return !disposed && !contextLost && playing; }
  function fitCamera(delta = 0) {
    heroPerformance.getBounds(bounds);
    const extent = Math.max(Math.abs(bounds.min.x), Math.abs(bounds.max.x), Math.abs(bounds.min.y), Math.abs(bounds.max.y));
    const zoom = Math.min(1, 2.275 / (extent + 0.13));
    camera.zoom += (zoom - camera.zoom) * (zoom < camera.zoom ? 1 : 1 - Math.exp(-3 * delta));
    camera.updateProjectionMatrix();
  }
  function frame(now) {
    raf = 0;
    if (!canAnimate()) return;
    // Keep gesture timing in real seconds even when a slower device misses frames.
    const delta = lastTime ? Math.min((now - lastTime) / 1000, 2) : 0;
    lastTime = now;
    const ease = 1 - Math.exp(-5 * delta);
    for (const key of ['x', 'y', 'near']) attention[key] += (desired[key] - attention[key]) * ease;
    heroPerformance.update(delta, attention);
    fitCamera(delta);
    render();
    raf = requestAnimationFrame(frame);
  }
  function setPlaying(next, enabled) {
    playing = next;
    stop();
    if (!enabled) {
      desired = { x: 0, y: 0, near: 0 };
      attention = { ...desired };
      heroPerformance.reset();
      fitCamera();
      if (!disposed && !contextLost) render();
    }
    if (canAnimate()) raf = requestAnimationFrame(frame);
  }
  function resize() {
    if (disposed || contextLost) return;
    const width = Math.max(1, Math.round(stage.clientWidth));
    renderer.setSize(width, width, false);
    fitCamera();
    render();
  }
  function pointer(event) {
    if (!canAnimate() || event.pointerType === 'touch') return;
    desired = getEveAttention(event.clientX, event.clientY, target.getBoundingClientRect());
  }
  function leave(event) {
    if (!event.relatedTarget) desired = { x: 0, y: 0, near: 0 };
  }
  function greet(event) {
    if (event.pointerType === 'touch' || !canAnimate() || performance.now() - lastGreeting < 5500) return;
    if (heroPerformance.react('wave')) lastGreeting = performance.now();
  }
  function activate() {
    const gestures = ['spin', 'tap', 'happy', 'wave', 'read'];
    let gesture = gestures[clickIndex++ % gestures.length];
    if (gesture === heroPerformance.getState().action) gesture = gestures[clickIndex++ % gestures.length];
    heroPerformance.react(gesture);
  }
  const player = { setPlaying, react:activate };
  const resizeObserver = new ResizeObserver(resize);
  function lost(event) {
    event.preventDefault();
    contextLost = true;
    onFallback();
  }
  function restored() {
    contextLost = false;
    resize();
    onReady(player);
  }
  function pageHide(event) {
    stop();
    if (event.persisted) return;
    disposed = true;
    resizeObserver.disconnect();
    removeEventListener('pointermove', pointer);
    removeEventListener('pointerout', leave);
    interact?.removeEventListener('pointerenter', greet);
    removeEventListener('pagehide', pageHide);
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
  resizeObserver.observe(stage);
  addEventListener('pointermove', pointer, { passive: true });
  addEventListener('pointerout', leave, { passive: true });
  interact?.addEventListener('pointerenter', greet);
  addEventListener('pagehide', pageHide);
  canvas.addEventListener('webglcontextlost', lost);
  canvas.addEventListener('webglcontextrestored', restored);
  onReady(player);
}
