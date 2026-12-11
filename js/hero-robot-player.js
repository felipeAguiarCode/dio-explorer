/* Os dois modos da EVA compartilham controles, preferência de movimento e visibilidade. */
(() => {
  const target = document.getElementById('heroCharacter');
  const stage = target.querySelector('.ahc-stage');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const button = document.getElementById('eveMotion');
  const interact = document.getElementById('eveInteract');
  let player = null, override = null, visible = true, suspended = false;
  let spritePlayer;
  const enabled = () => override ?? !motion.matches;

  function sync() {
    const playing = enabled() && visible && !document.hidden && !suspended;
    target.classList.toggle('is-paused', !playing);
    button.setAttribute('aria-pressed', String(enabled()));
    button.title = enabled() ? 'Pausar animações da EVA' : 'Animar EVA';
    button.setAttribute('aria-label', button.title);
    player?.setPlaying(playing, enabled());
  }
  function select(next, mode) {
    if (player !== next) player?.setPlaying(false, true);
    player = next;
    window.__hero3d = mode;
    target.classList.toggle('is-ready', mode === 'ready');
    target.classList.toggle('is-sprite', mode === 'fallback' && !!next);
    button.hidden = interact.hidden = !next;
    sync();
  }
  button.addEventListener('click', () => { override = !enabled(); sync(); });
  interact.addEventListener('click', () => {
    if (!enabled()) override = true;
    sync();
    player?.react();
  });
  const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
  observer.observe(target);
  motion.addEventListener('change', sync);
  document.addEventListener('visibilitychange', sync);
  addEventListener('pagehide', () => { suspended = true; sync(); });
  addEventListener('pageshow', () => { suspended = false; sync(); });

  async function loadSprites() {
    const sheet = new Image();
    sheet.src = new URL('../assets/hero/eve-gestos.webp', scriptUrl).href;
    await sheet.decode();
    const sprite = document.createElement('div');
    sprite.className = 'eve-sprites';
    sprite.setAttribute('aria-hidden', 'true');
    sprite.style.backgroundImage = 'url("' + sheet.src + '")';
    stage.append(sprite);
    // O atlas contém aceno, leitura e giro, com 32 quadros para cada gesto.
    const frames = Array.from({length:96}, (_, i) => ({
      offset:i / 96, easing:'steps(1, end)',
      backgroundPosition:(i % 8) * 100 / 7 + '% ' + Math.floor(i / 8) * 100 / 11 + '%'
    }));
    frames.push({...frames[0], offset:1});
    const duration = 9600;
    const animation = sprite.animate(frames, {duration, iterations:Infinity, fill:'both'});
    animation.pause();
    animation.currentTime = 0;
    return {
      setPlaying(playing) { if (playing) animation.play(); else animation.pause(); },
      react() {
        const gesture = Math.floor((animation.currentTime % duration) / (duration / 3));
        animation.currentTime = ((gesture + 1) % 3) * (duration / 3);
      }
    };
  }
  const scriptUrl = document.currentScript.src;
  async function fallback() {
    select(null, 'fallback');
    try {
      spritePlayer ??= loadSprites();
      const next = await spritePlayer;
      if (window.__hero3d === 'fallback') select(next, 'fallback');
    } catch {
      spritePlayer = null;
    }
  }
  if (location.protocol === 'file:') fallback();
  else {
    window.__hero3d = 'loading';
    import('./hero-robot.js?v=eve-player-3')
      .then(module => module.initEve(next => select(next, 'ready'), fallback))
      .catch(fallback);
  }
})();
