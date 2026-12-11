// Virtual time only: the director advances when the visible hero renders a frame.
export const EVE_ACTIONS = Object.freeze([
  { id: 'wave', duration: 3.6 },
  { id: 'look', duration: 3.6 },
  { id: 'inspect', duration: 4.8 },
  { id: 'read', duration: 5.4 },
  { id: 'think', duration: 4.8 },
  { id: 'spin', duration: 5.4 },
  { id: 'tap', duration: 3.8 },
  { id: 'happy', duration: 3.6 },
  { id: 'curious', duration: 3.6 },
  { id: 'stretch', duration: 4.2 },
  { id: 'surprise', duration: 3.2 },
  { id: 'peek', duration: 3.6 }
]);

const TAU = Math.PI * 2;
const clamp = value => Math.max(0, Math.min(1, value));
const smooth = value => { const t = clamp(value); return t * t * (3 - 2 * t); };

export function sampleEvePose(action, progress = 0, time = 0, variation = 0.5) {
  const p = clamp(progress), enter = smooth(p / 0.18), exit = 1 - smooth((p - 0.78) / 0.22);
  const e = enter * exit, phase = p * TAU, side = variation < 0.5 ? -1 : 1;
  const pose = {
    root: [Math.sin(time * 0.63) * 0.015, Math.sin(time * 0.7) * 0.045, Math.sin(time * 0.48) * 0.018],
    position: [Math.sin(time * 0.34) * 0.025, Math.sin(time * 1.1) * 0.035, 0],
    scale: 1, head: [0, Math.sin(time * 0.43) * 0.035, 0],
    attention: 1 - e * (action === 'spin' ? 1 : 0.35), gestureWeight: e,
    left: [0, 0, 0], right: [0, 0, 0], leftLift: 0, rightLift: 0,
    eyes: [{}, {}], eyeScale: [1, 1], gaze: [0, 0],
    book: 0, scanner: 0, scanY: Math.sin(time * 2) * 0.25,
    ripple: 0, rippleScale: 1
  };
  const expression = (name, amount) => { for (const eye of pose.eyes) eye[name] = amount * e; };
  switch (action) {
    case 'wave': {
      const arm = side < 0 ? pose.right : pose.left;
      arm[2] = side * (2.65 + Math.sin(phase * 3.5) * 0.36) * e;
      arm[0] = 0.08 * e;
      pose[side < 0 ? 'rightLift' : 'leftLift'] = 0.35 * e;
      pose.head[2] = -side * 0.2 * e;
      pose.root[2] += -side * 0.06 * e;
      pose.scale = 1 - 0.12 * e;
      pose.position[0] -= side * 0.16 * e;
      expression('happy', 0.85);
      break;
    }
    case 'look':
      pose.head[1] += Math.sin(phase - 0.6) * 0.48 * e;
      pose.head[0] = Math.sin(phase * 1.2) * 0.12 * e;
      pose.root[1] += Math.sin(phase - 0.6) * 0.13 * e;
      pose.gaze[0] = Math.sin(phase) * 0.025 * e;
      expression('curious', 0.35);
      break;
    case 'inspect':
      pose.scale = 1 - 0.06 * e;
      pose.head = [0.07 * e, -0.32 * e, -0.1 * e];
      pose.right = [-0.85 * e, 0, -0.65 * e];
      pose.rightLift = 0.22 * e;
      pose.left[2] = 0.25 * e;
      pose.root[1] += 0.04 * e;
      pose.scanner = e;
      pose.gaze = [-0.025 * e, Math.sin(time * 2) * 0.018 * e];
      expression('focused', 0.7);
      break;
    case 'read':
      pose.head = [(0.3 + Math.sin(time * 1.2) * 0.04) * e, Math.sin(phase * 2) * 0.1 * e, 0];
      pose.left = [-1.1 * e, -0.12 * e, 0.55 * e];
      pose.right = [-1.1 * e, 0.12 * e, -0.55 * e];
      pose.leftLift = pose.rightLift = 0.2 * e;
      pose.gaze = [Math.sin(phase * 4) * 0.028 * e, -0.025 * e];
      pose.book = e;
      expression('focused', 0.5);
      expression('soft', 0.22);
      break;
    case 'think':
      pose.head = [-0.12 * e, 0.2 * e, 0.25 * e];
      pose.right = [0.75 * e, -0.18 * e, 2.2 * e];
      pose.left[2] = 0.18 * e;
      pose.gaze = [0.018 * e, 0.023 * e];
      pose.eyes[0].curious = 0.72 * e;
      pose.eyes[1].focused = 0.55 * e;
      pose.eyes[1].sad = 0.15 * e;
      pose.eyeScale[1] = 1 - 0.24 * e;
      break;
    case 'spin': {
      // Full turns finish at an equivalent orientation, so returning to idle never snaps.
      const turn = smooth(p);
      pose.root[1] += side * TAU * 2 * turn;
      pose.root[2] += side * TAU * turn;
      pose.left = [-0.15 * e, 0, 1.45 * e];
      pose.right = [-0.15 * e, 0, -1.45 * e];
      pose.scale = 1 - 0.23 * e;
      pose.position[1] += 0.08 * e;
      expression('happy', 0.95);
      break;
    }
    case 'tap': {
      const contact = p > 0.42 && p < 0.72 ? Math.sin((p - 0.42) / 0.3 * Math.PI) : 0;
      const ring = clamp((p - 0.51) / 0.2);
      pose.right = [(-1.35 - contact * 0.45) * e, 0.1 * e, -0.28 * e];
      pose.head = [0.08 * e, -0.18 * e, -0.08 * e];
      pose.position[2] = 0.2 * e;
      pose.root[2] -= 0.055 * e;
      pose.ripple = p > 0.51 && p < 0.71 ? Math.sin(ring * Math.PI) : 0;
      pose.rippleScale = 0.6 + ring * 3.2;
      expression('curious', 0.6);
      break;
    }
    case 'happy':
      pose.scale = 1 - 0.04 * e;
      pose.left[2] = (0.6 + Math.sin(phase * 2.5) * 0.2) * e;
      pose.right[2] = -(0.6 + Math.sin(phase * 2.5) * 0.2) * e;
      pose.head[2] = Math.sin(phase * 2) * 0.13 * e;
      pose.position[1] += Math.abs(Math.sin(phase * 2)) * 0.09 * e;
      expression('happy', 1);
      break;
    case 'curious':
      pose.head = [0.06 * e, -side * 0.22 * e, side * 0.24 * e];
      pose.root[2] += side * 0.07 * e;
      pose.eyes[0].curious = 0.8 * e;
      pose.eyes[1].soft = 0.6 * e;
      pose.eyeScale[side < 0 ? 0 : 1] = 1 - 0.22 * e;
      break;
    case 'stretch':
      pose.left = [-0.25 * e, 0, 1.3 * e];
      pose.right = [-0.25 * e, 0, -1.3 * e];
      pose.head[0] = -0.12 * e;
      pose.scale = 1 - 0.12 * e;
      pose.root[2] += Math.sin(phase) * 0.11 * e;
      expression('soft', 0.65);
      break;
    case 'surprise':
      pose.left[2] = 0.7 * e;
      pose.right[2] = -0.7 * e;
      pose.head[0] = -0.1 * e;
      pose.position[1] += 0.08 * e;
      pose.position[2] -= 0.12 * e;
      expression('surprised', 0.9);
      break;
    case 'peek':
      pose.position[0] += side * 0.12 * e;
      pose.head = [0, side * 0.28 * e, -side * 0.17 * e];
      pose.root[2] += -side * 0.08 * e;
      pose.eyes[0].focused = 0.45 * e;
      pose.eyes[1].curious = 0.6 * e;
      pose.eyeScale[side < 0 ? 1 : 0] = 1 - 0.85 * e;
      break;
  }
  return pose;
}

export function getEveAttention(clientX, clientY, rect) {
  if (![clientX, clientY, rect?.left, rect?.top, rect?.width, rect?.height].every(Number.isFinite) || rect.width <= 0 || rect.height <= 0) {
    return { x: 0, y: 0, near: 0 };
  }
  const dx = clientX - rect.left - rect.width / 2, dy = clientY - rect.top - rect.height / 2;
  return {
    x: Math.max(-1, Math.min(1, dx / (rect.width * 0.85))),
    y: Math.max(-1, Math.min(1, dy / (rect.height * 0.85))),
    near: 1 - clamp(Math.hypot(dx, dy) / (Math.max(rect.width, rect.height) * 0.9))
  };
}

function mixPoses(from, to, amount) {
  const mix = (a, b, path = '') => {
    if (typeof a === 'number' || typeof b === 'number') {
      const start = a || 0, end = b || 0;
      const distance = path.startsWith('root.') ? Math.atan2(Math.sin(end - start), Math.cos(end - start)) : end - start;
      return start + distance * amount;
    }
    const result = Array.isArray(a) || Array.isArray(b) ? [] : {};
    for (const key of new Set([...Object.keys(a || {}), ...Object.keys(b || {})])) result[key] = mix(a?.[key], b?.[key], path ? path + '.' + key : key);
    return result;
  };
  return mix(from, to);
}

export function createEveDirector(seed = 1) {
  let randomState = (Number(seed) >>> 0) || 1;
  const random = () => {
    randomState ^= randomState << 13; randomState ^= randomState >>> 17; randomState ^= randomState << 5;
    return (randomState >>> 0) / 4294967296;
  };
  let time = 0, elapsed = 0, action = EVE_ACTIONS[0], variation = random();
  let duration = action.duration, blinkAt = 2 + random() * 3.5;
  let previousPose = sampleEvePose('wave', 0), transition = null;
  const recent = ['wave'];
  function getState() { return { action: action?.id || 'idle', progress: elapsed / duration, time, duration }; }
  function update(delta) {
    if (!Number.isFinite(delta) || delta < 0 || delta > 60) throw new RangeError('Use de 0 a 60 segundos de tempo virtual.');
    time += delta;
    let remaining = delta;
    while (remaining > 0) {
      const step = Math.min(remaining, duration - elapsed);
      elapsed += step;
      remaining -= step;
      if (elapsed >= duration) {
        elapsed = 0;
        if (action) { action = null; duration = 0.55 + random() * 0.95; }
        else {
          const subtle = ['look', 'curious', 'peek'];
          const needsFullPose = recent.length === 1 || subtle.includes(recent.at(-1));
          const candidates = EVE_ACTIONS.filter(candidate => !recent.includes(candidate.id) && (!needsFullPose || !subtle.includes(candidate.id)));
          action = candidates[Math.floor(random() * candidates.length)];
          recent.push(action.id);
          if (recent.length > 3) recent.shift();
          duration = action.duration * (0.88 + random() * 0.24);
          variation = random();
        }
      }
    }
    if (time > blinkAt + 0.2) blinkAt = time + 2.4 + random() * 3.6;
    const pose = sampleEvePose(action?.id, elapsed / duration, time, variation);
    const blink = time >= blinkAt && time <= blinkAt + 0.2 ? 1 - Math.sin((time - blinkAt) / 0.2 * Math.PI) * 0.95 : 1;
    pose.eyeScale = pose.eyeScale.map(scale => scale * blink);
    if (transition) {
      transition.elapsed += delta;
      previousPose = mixPoses(transition.pose, pose, smooth(transition.elapsed / 0.3));
      if (transition.elapsed >= 0.3) transition = null;
    } else previousPose = pose;
    return previousPose;
  }
  function request(id) {
    const next = EVE_ACTIONS.find(candidate => candidate.id === id);
    if (!next || action?.id === id) return false;
    transition = { pose: previousPose, elapsed: 0 };
    action = next;
    elapsed = 0;
    duration = next.duration;
    variation = random();
    recent.push(id);
    if (recent.length > 3) recent.shift();
    return true;
  }
  return { update, getState, request };
}
