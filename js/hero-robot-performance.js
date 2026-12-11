import * as THREE from '../assets/vendor/three/three.module.min.js';
import { createEveDirector, sampleEvePose } from './hero-robot-motion.js?v=eve-reactive-2';

function joint(model, name, position, nodes) {
  const group = new THREE.Group();
  group.name = name;
  group.position.set(...position);
  model.add(group);
  model.updateMatrixWorld(true);
  for (const node of nodes) if (node) group.attach(node);
  return group;
}

function hologram(name, width, height, book = false) {
  const group = new THREE.Group();
  group.name = name;
  const material = new THREE.MeshBasicMaterial({ color: 0x70daff, transparent: true, opacity: 0.08, side: THREE.DoubleSide, depthWrite: false, toneMapped: false });
  group.add(new THREE.Mesh(new THREE.PlaneGeometry(width, height), material));
  const vertices = [], w = width / 2, h = height / 2;
  const line = (x1, y1, x2, y2) => vertices.push(x1, y1, 0.01, x2, y2, 0.01);
  line(-w, -h, w, -h); line(w, -h, w, h); line(w, h, -w, h); line(-w, h, -w, -h);
  if (book) {
    line(0, -h, 0, h);
    for (const side of [-1, 1]) for (let row = 0; row < 4; row++) {
      const y = h - 0.16 - row * 0.13;
      line(side * 0.1, y, side * (w - 0.12 - (row % 2) * 0.07), y);
    }
  } else {
    for (let row = 0; row < 3; row++) line(-w + 0.12, h - 0.18 - row * 0.15, w - 0.12 - row * 0.08, h - 0.18 - row * 0.15);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  const ink = new THREE.LineBasicMaterial({ color: 0x9be5ff, transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false });
  group.add(new THREE.LineSegments(geometry, ink));
  group.visible = false;
  return group;
}

export function createEvePerformance(model, pivot, seed) {
  const director = createEveDirector(seed);
  const eyeNodes = ['Eve_Eye_Left', 'Eve_Eye_Right'].map(name => model.getObjectByName(name));
  const head = joint(model, 'Eve_Head_Joint', [0, 0.78, 0], [model.getObjectByName('Eve_Head'), ...eyeNodes]);
  const right = joint(model, 'Eve_Right_Shoulder', [-0.88, 0.1, 0.12], [model.getObjectByName('Eve_Arm_Right')]);
  const left = joint(model, 'Eve_Left_Shoulder', [0.88, 0.1, 0.12], [model.getObjectByName('Eve_Arm_Left')]);
  const eyes = eyeNodes.filter(Boolean).map(node => ({ node, position: node.position.clone(), scale: node.scale.clone() }));

  const book = hologram('Eve_Reading_Hologram', 1.45, 0.85, true);
  book.position.set(0, -0.28, 1.32);
  book.rotation.x = -0.18;
  model.add(book);
  const scanner = hologram('Eve_Scanner_Hologram', 0.8, 0.72);
  scanner.position.set(-1.05, 0.5, 1.05);
  scanner.rotation.y = 0.18;
  model.add(scanner);
  const scanGeometry = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-0.32, 0, 0.02), new THREE.Vector3(0.32, 0, 0.02)]);
  const scanLine = new THREE.Line(scanGeometry, new THREE.LineBasicMaterial({ color: 0xe5faff, transparent: true, depthWrite: false, toneMapped: false }));
  scanner.add(scanLine);
  const ripple = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.112, 48), new THREE.MeshBasicMaterial({ color: 0x9be5ff, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false, toneMapped: false }));
  ripple.name = 'Eve_Screen_Touch';
  ripple.position.set(-0.96, -0.2, 2.2);
  ripple.visible = false;
  model.add(ripple);
  const meshes = [];
  model.traverse(node => { if (node.geometry) meshes.push(node); });

  function setHologram(group, opacity) {
    group.visible = opacity > 0.01;
    group.scale.setScalar(0.9 + opacity * 0.1);
    group.traverse(node => {
      if (node.material) node.material.opacity = opacity * (node.isMesh ? 0.08 : 0.85);
    });
  }
  function apply(pose, attention = {}) {
    const x = Math.max(-1, Math.min(1, attention.x || 0)), y = Math.max(-1, Math.min(1, attention.y || 0));
    const near = Math.max(0, Math.min(1, attention.near || 0)), weight = pose.attention;
    pivot.rotation.set(pose.root[0] + y * 0.065 * weight, pose.root[1] - 0.2 + x * 0.13 * weight, pose.root[2]);
    pivot.position.set(...pose.position);
    pivot.position.x += x * near * 0.035;
    pivot.scale.setScalar(pose.scale * (1 + near * 0.015));
    head.rotation.set(pose.head[0] + y * 0.28 * weight, pose.head[1] + x * 0.5 * weight, pose.head[2] - x * 0.055 * weight);
    right.position.y = 0.1 + pose.rightLift;
    left.position.y = 0.1 + pose.leftLift;
    right.rotation.set(...pose.right);
    left.rotation.set(...pose.left);
    const welcomingArm = x < 0 ? right : left;
    welcomingArm.rotation.z += (x < 0 ? -1 : 1) * near * (1 - pose.gestureWeight) * 0.55;
    eyes.forEach((eye, index) => {
      eye.node.scale.copy(eye.scale);
      eye.node.scale.y *= pose.eyeScale[index];
      eye.node.position.copy(eye.position);
      eye.node.position.x += pose.gaze[0] + x * 0.055 * weight;
      eye.node.position.y += pose.gaze[1] - y * 0.028 * weight;
      eye.node.morphTargetInfluences?.fill(0);
      const expression = { ...pose.eyes[index] };
      expression.curious = Math.max(expression.curious || 0, near * 0.28 * weight);
      const total = Math.max(1, Object.values(expression).reduce((sum, value) => sum + value, 0));
      for (const [name, value] of Object.entries(expression)) {
        const morph = eye.node.morphTargetDictionary?.[name];
        if (morph !== undefined) eye.node.morphTargetInfluences[morph] = value / total;
      }
    });
    setHologram(book, pose.book);
    setHologram(scanner, pose.scanner);
    scanLine.position.y = pose.scanY;
    ripple.visible = pose.ripple > 0.01;
    ripple.material.opacity = pose.ripple * 0.8;
    ripple.scale.setScalar(pose.rippleScale);
  }
  function update(delta, attention) {
    apply(director.update(delta), attention);
  }
  function reset() { apply(sampleEvePose(null, 0, 0)); }
  function getBounds(box) {
    pivot.updateMatrixWorld(true);
    box.makeEmpty();
    for (const mesh of meshes) {
      let visible = true;
      for (let parent = mesh; parent; parent = parent.parent) if (!parent.visible) { visible = false; break; }
      if (visible) box.expandByObject(mesh);
    }
    return box;
  }
  function getPoseState() {
    return {
      head: head.rotation.toArray().slice(0, 3),
      left: left.rotation.toArray().slice(0, 3), right: right.rotation.toArray().slice(0, 3),
      eyes: eyes.map(eye => ({ position: eye.node.position.toArray(), expression: [...(eye.node.morphTargetInfluences || [])] }))
    };
  }
  return { update, reset, applyPose: apply, getState: director.getState, react: director.request, getBounds, getPoseState };
}
