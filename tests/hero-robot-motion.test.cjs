const test = require('node:test');
const assert = require('node:assert/strict');
const motion = import('../js/hero-robot-motion.js');

test('o tempo virtual conserva a sequência com o mesmo seed e não avança durante uma pausa', async () => {
  const { createEveDirector } = await motion;
  const first = createEveDirector(924), second = createEveDirector(924);
  for (let frame = 0; frame < 1200; frame++) assert.deepEqual(first.update(0.05), second.update(0.05));
  const before = first.getState();
  first.update(0);
  assert.deepEqual(first.getState(), before);
  for (const delta of [-1, NaN, Infinity, 61]) assert.throws(() => first.update(delta), RangeError);
  assert.deepEqual(first.getState(), before);
  assert.ok(Math.abs(before.time - 60) < 1e-8);
});

test('os gestos variam, incluem todo o repertório e não repetem os três anteriores', async () => {
  const { createEveDirector, EVE_ACTIONS } = await motion;
  const director = createEveDirector(21), actions = [];
  let previous = 'idle';
  for (let step = 0; step < 12000; step++) {
    director.update(0.05);
    const { action } = director.getState();
    if (action !== 'idle' && action !== previous) {
      assert.ok(!actions.slice(-3).includes(action), actions.join(', '));
      actions.push(action);
    }
    previous = action;
  }
  assert.deepEqual([...new Set(actions)].sort(), EVE_ACTIONS.map(action => action.id).sort());
  const other = createEveDirector(912);
  const reference = createEveDirector(21);
  other.update(60);
  reference.update(60);
  assert.notDeepEqual(other.getState(), reference.getState());
});

test('todas as poses têm valores finitos, olhos válidos e retornam suavemente à posição de repouso', async () => {
  const { EVE_ACTIONS, sampleEvePose } = await motion;
  const values = value => typeof value === 'number' ? [value] : Object.values(value).flatMap(values);
  const neutral = sampleEvePose(null, 0, 0);
  for (const { id } of EVE_ACTIONS) for (const variation of [0.1, 0.9]) {
    for (let step = 0; step <= 100; step++) {
      const pose = sampleEvePose(id, step / 100, 0, variation);
      assert.ok(values(pose).every(Number.isFinite), id);
      assert.ok(pose.eyeScale.every(scale => scale > 0 && scale <= 1), id);
      assert.ok(pose.scale >= 0.7 && pose.scale <= 1, id);
      for (const eye of pose.eyes) assert.ok(Object.values(eye).every(weight => weight >= 0 && weight <= 1), id);
    }
    const end = sampleEvePose(id, 1, 0, variation);
    for (const angles of [end.left, end.right, end.head]) assert.ok(angles.every(angle => Math.abs(angle) < 1e-8), id);
    assert.deepEqual(end.position, neutral.position);
    for (const rotation of end.root) assert.ok(Math.abs(Math.sin(rotation)) < 1e-8 && Math.cos(rotation) > 0.9999, id);
    assert.equal(end.book + end.scanner + end.ripple, 0, id);
  }
});

test('leitura, consulta e toque aparecem somente nos gestos correspondentes e o giro abre os braços', async () => {
  const { sampleEvePose } = await motion;
  assert.equal(sampleEvePose('read', 0.5).book, 1);
  assert.equal(sampleEvePose('inspect', 0.5).scanner, 1);
  assert.ok(sampleEvePose('tap', 0.61).ripple > 0.9);
  assert.equal(sampleEvePose('tap', 0.9).ripple, 0);
  const spin = sampleEvePose('spin', 0.5);
  assert.ok(spin.left[2] > 1.4 && spin.right[2] < -1.4);
  assert.ok(spin.scale < 0.8);
  assert.notDeepEqual(sampleEvePose('think', 0.5).eyes[0], sampleEvePose('think', 0.5).eyes[1]);
});

test('a EVA começa acenando e o tempo dos gestos continua correto com poucos frames', async () => {
  const { createEveDirector } = await motion;
  const fast = createEveDirector(42), slow = createEveDirector(42);
  assert.equal(fast.getState().action, 'wave');
  for (let frame = 0; frame < 120; frame++) fast.update(1 / 60);
  for (let frame = 0; frame < 8; frame++) slow.update(0.25);
  assert.equal(slow.getState().action, 'wave');
  assert.ok(Math.abs(fast.getState().progress - slow.getState().progress) < 1e-8);
  assert.ok(Math.abs(slow.update(0).left[2]) > 2 || Math.abs(slow.update(0).right[2]) > 2);
  for (let step = 0; step < 100; step++) {
    slow.update(0.1);
    if (!['wave', 'idle'].includes(slow.getState().action)) break;
  }
  assert.ok(['inspect', 'read', 'think', 'spin', 'tap', 'happy', 'stretch', 'surprise'].includes(slow.getState().action));
});

test('as reações ao clique interrompem uma pose com transição contínua, inclusive durante o giro', async () => {
  const { createEveDirector } = await motion;
  const director = createEveDirector(4);
  director.request('spin');
  const before = director.update(2.2);
  assert.equal(director.request('think'), true);
  const initial = director.update(0);
  assert.deepEqual(initial.root, before.root);
  assert.deepEqual(initial.left, before.left);
  let previous = initial;
  for (let frame = 0; frame < 30; frame++) {
    const pose = director.update(1 / 60);
    const angularChange = Math.abs(Math.atan2(Math.sin(pose.root[1] - previous.root[1]), Math.cos(pose.root[1] - previous.root[1])));
    assert.ok(angularChange < 0.4);
    previous = pose;
  }
  assert.equal(director.getState().action, 'think');
  assert.equal(director.request('unknown'), false);
  assert.equal(director.request('think'), false);
});

test('a atenção usa as coordenadas locais da EVA e limita direção, proximidade e entradas inválidas', async () => {
  const { getEveAttention } = await motion;
  const rect = { left: 100, top: 200, width: 300, height: 300 };
  assert.deepEqual(getEveAttention(250, 350, rect), { x: 0, y: 0, near: 1 });
  assert.ok(getEveAttention(100, 200, rect).x < 0);
  assert.ok(getEveAttention(400, 500, rect).y > 0);
  assert.deepEqual(getEveAttention(9999, -9999, rect), { x: 1, y: -1, near: 0 });
  for (const bounds of [null, { ...rect, width: 0 }]) assert.deepEqual(getEveAttention(250, 350, bounds), { x: 0, y: 0, near: 0 });
  assert.deepEqual(getEveAttention(NaN, 350, rect), { x: 0, y: 0, near: 0 });
});
