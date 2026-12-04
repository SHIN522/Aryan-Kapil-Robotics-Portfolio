(() => {
  'use strict';
  const mounted = new WeakMap();
  const activePlayers = new Set();
  const slideInterval = 4500;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const node = (tag, className, text) => {
    const result = document.createElement(tag);
    if (className) result.className = className;
    if (text) result.textContent = text;
    return result;
  };
  function button(text, name, action) {
    const element = node('button', 'rv-control', text);
    element.type = 'button';
    element.setAttribute('aria-label', name);
    element.addEventListener('click', action);
    return element;
  }

  // Both views use the same slide state, so closing the viewer leaves the
  // inline gallery on the last image inspected.
  function makePlayer(slides, label, initial, fullscreen, onChange, onExpand, playing = !reducedMotion.matches) {
    let index = initial, activeLayer, currentWidth = 0, currentHeight = 0, requestVersion = 0;
    let touchStart = null, suppressClickUntil = 0;
    let timer, hovering = false, visible = false, covered = false;
    const root = node('div', 'rv-player');
    root.setAttribute('role', 'region');
    root.setAttribute('aria-roledescription', 'carousel');
    root.setAttribute('aria-label', label);
    const frame = node(fullscreen ? 'div' : 'button', 'rv-frame');
    if (!fullscreen) {
      frame.type = 'button';
      frame.setAttribute('aria-label', 'View ' + label + ' full screen');
      frame.addEventListener('click', () => {
        if (performance.now() > suppressClickUntil) onExpand(index, frame);
      });
    }
    const count = node('span', 'rv-count');
    const caption = node('p', 'rv-caption');
    const controls = node('div', 'rv-controls');
    count.setAttribute('aria-atomic', 'true');
    function navigate(delta) { show((index + delta + slides.length) % slides.length, true); }
    const toggle = button('', '', () => setPlaying(!playing));
    function schedule() {
      clearTimeout(timer);
      if (!playing || slides.length < 2 || !visible || covered || hovering || touchStart ||
          document.hidden || root.querySelector(':focus-visible') || !root.isConnected) return;
      timer = setTimeout(() => show((index + 1) % slides.length, true, true), slideInterval);
    }
    function setPlaying(value) {
      playing = value;
      toggle.textContent = playing ? 'Pause' : 'Play';
      toggle.setAttribute('aria-label', playing ? 'Pause slideshow' : 'Play slideshow');
      schedule();
    }
    function followMotionPreference() { setPlaying(!reducedMotion.matches); }
    for (const event of ['focusin', 'focusout']) root.addEventListener(event, () => queueMicrotask(schedule));
    root.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch') return;
      hovering = true;
      schedule();
    });
    root.addEventListener('pointerleave', () => {
      hovering = false;
      schedule();
    });
    if (slides.length > 1) {
      controls.append(toggle, button('Previous', 'Previous image', () => navigate(-1)), count,
        button('Next', 'Next image', () => navigate(1)));
    }
    if (!fullscreen) controls.append(button('Full screen', 'Open full-screen viewer', e => onExpand(index, e.currentTarget)));
    root.append(frame, controls, caption);
    function resize() {
      const width = root.clientWidth;
      if (!width) return;
      const slide = slides[index];
      const ratio = slide.width > 0 && slide.height > 0 ? slide.width / slide.height : 1.5;
      const maxHeight = fullscreen
        ? Math.max(105, root.closest('dialog').clientHeight - controls.offsetHeight - caption.offsetHeight - 152)
        : Math.max(185, Math.min(innerHeight * .57, 650));
      const w = Math.round(Math.min(width, maxHeight * ratio));
      const h = Math.round(w / ratio);
      if (w !== currentWidth || h !== currentHeight) {
        frame.style.width = w + 'px';
        frame.style.height = h + 'px';
        currentWidth = w; currentHeight = h;
      }
    }
    function show(n, synchronize = false, automatic = false) {
      schedule();
      if (n === index && activeLayer) return;
      index = n;
      const version = ++requestVersion;
      const slide = slides[n];
      count.setAttribute('aria-live', automatic ? 'off' : 'polite');
      count.textContent = (n + 1) + ' / ' + slides.length;
      count.setAttribute('aria-label', 'Image ' + (n + 1) + ' of ' + slides.length);
      caption.textContent = slide.caption;
      const pending = node('span', 'rv-layer');
      const blur = node('img', 'rv-blur');
      blur.alt = ''; blur.setAttribute('aria-hidden', 'true');
      const photo = node('img', 'rv-photo');
      photo.alt = slide.alt; photo.decoding = 'async';
      pending.append(blur, photo);
      function reveal() {
        if (version !== requestVersion || !root.isConnected) return;
        if (photo.naturalWidth) {
          slide.width = photo.naturalWidth; slide.height = photo.naturalHeight;
        }
        resize();
        const oldLayer = activeLayer;
        if (oldLayer) oldLayer.setAttribute('aria-hidden', 'true');
        activeLayer = pending;
        frame.append(pending);
        requestAnimationFrame(() => {
          if (pending !== activeLayer) return;
          pending.classList.add('rv-current');
          oldLayer?.classList.remove('rv-current');
        });
        if (oldLayer) window.setTimeout(() => oldLayer.remove(), 700);
      }
      photo.addEventListener('load', reveal, { once: true });
      photo.addEventListener('error', () => {
        if (version !== requestVersion || !root.isConnected) return;
        caption.textContent = 'Image unavailable. ' + (slide.caption || slide.alt);
        reveal();
      }, { once: true });
      photo.src = slide.src;
      blur.src = slide.src;
      resize();
      if (synchronize) onChange(n);
    }
    function keydown(event) {
      if (event.altKey || event.ctrlKey || event.metaKey || slides.length < 2) return;
      if (!['ArrowRight','ArrowLeft','Home','End'].includes(event.key)) return;
      event.preventDefault(); event.stopPropagation();
      if (event.key === 'Home') show(0, true);
      else if (event.key === 'End') show(slides.length - 1, true);
      else navigate(event.key === 'ArrowRight' ? 1 : -1);
    }
    root.addEventListener('keydown', keydown);
    frame.addEventListener('touchstart', e => {
      touchStart = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null;
      schedule();
    }, { passive: true });
    frame.addEventListener('touchcancel', () => { touchStart = null; schedule(); }, { passive: true });
    frame.addEventListener('touchend', e => {
      if (!touchStart || slides.length === 1) return;
      const dx = e.changedTouches[0].clientX - touchStart[0];
      const dy = e.changedTouches[0].clientY - touchStart[1];
      touchStart = null;
      schedule();
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        suppressClickUntil = performance.now() + 450;
        navigate(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
    let observer, visibilityObserver;
    function start() {
      show(initial);
      if (window.ResizeObserver) { observer = new ResizeObserver(resize); observer.observe(root); }
      if (window.IntersectionObserver) {
        visibilityObserver = new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          schedule();
        });
        visibilityObserver.observe(frame);
      } else {
        visible = true;
      }
      document.addEventListener('visibilitychange', schedule);
      reducedMotion.addEventListener('change', followMotionPreference);
      setPlaying(playing);
      activePlayers.add(resize);
    }
    function destroy() {
      clearTimeout(timer);
      observer?.disconnect();
      visibilityObserver?.disconnect();
      document.removeEventListener('visibilitychange', schedule);
      reducedMotion.removeEventListener('change', followMotionPreference);
      activePlayers.delete(resize);
    }
    return { root, start, show, keydown, destroy, setPlaying, isPlaying: () => playing,
      setCovered(value) { covered = value; schedule(); } };
  }
  window.addEventListener('resize', () => activePlayers.forEach(fn => fn()), { passive: true });

  function enhance(element) {
    const figures = [...element.querySelectorAll(':scope > figure')];
    if (!figures.length) return;
    const slides = figures.map(figure => {
      const img = figure.querySelector('img');
      if (!img) return null;
      return { src: img.currentSrc || img.src, alt: img.alt,
        width: Number(img.getAttribute('width')), height: Number(img.getAttribute('height')),
        caption: figure.querySelector('figcaption')?.textContent.trim() || '' };
    }).filter(Boolean);
    if (!slides.length) return;
    mounted.get(element)?.();
    const label = element.getAttribute('aria-label') || 'Project images';
    let dialog;
    const inline = makePlayer(slides, label, 0, false, () => {}, openViewer);
    function openViewer(index, opener) {
      if (dialog?.open) return;
      inline.setCovered(true);
      dialog = node('dialog', 'rv-dialog');
      dialog.setAttribute('aria-label', label + ' full-screen viewer');
      const head = node('div', 'rv-dialog-head');
      const close = button('Close', 'Close full-screen viewer', () => dialog.close());
      head.append(node('strong', '', label), close);
      const full = makePlayer(slides, label, index, true, n => inline.show(n, false, true), null, inline.isPlaying());
      full.root.classList.add('rv-dialog-body');
      dialog.append(head, full.root); document.body.append(dialog);
      dialog.addEventListener('keydown', e => {
        if (e.key === 'Escape') e.stopPropagation();
        else if (!e.defaultPrevented) full.keydown(e);
      });
      dialog.addEventListener('close', () => {
        full.destroy(); dialog.remove(); dialog = null;
        inline.setPlaying(full.isPlaying());
        inline.setCovered(false);
        if (opener.isConnected) opener.focus({ preventScroll: true });
      }, { once: true });
      dialog.showModal(); full.start(); close.focus({ preventScroll: true });
    }
    element.replaceChildren(inline.root);
    inline.start();
    mounted.set(element, () => { inline.destroy(); if (dialog?.open) dialog.close(); });
  }
  function galleriesBelow(n, fn) {
    if (n.nodeType !== Node.ELEMENT_NODE) return;
    if (n.matches('[data-gallery]')) fn(n);
    n.querySelectorAll('[data-gallery]').forEach(fn);
  }
  document.querySelectorAll('[data-gallery]').forEach(enhance);
  new MutationObserver(changes => {
    for (const change of changes) {
      for (const added of change.addedNodes) galleriesBelow(added, enhance);
      if (change.target.nodeType === 1 && change.target.matches('[data-gallery]') &&
        [...change.addedNodes].some(n => n.nodeName === 'FIGURE')) enhance(change.target);
      for (const removed of change.removedNodes) {
        if (!removed.isConnected) galleriesBelow(removed, el => { mounted.get(el)?.(); mounted.delete(el); });
      }
    }
  }).observe(document.body, { childList: true, subtree: true });

  // Draw delayed samples of the pointer path only while the trail is visible.
  const enableTrail = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  let stopTrail;
  function updateTrail() {
    stopTrail?.(); stopTrail = null;
    if (!enableTrail.matches) return;
    const trail = Array.from({ length: 8 }, () => {
      const ghost = node('i', 'rv-cursor-ghost');
      ghost.setAttribute('aria-hidden', 'true'); document.body.append(ghost);
      return ghost;
    });
    const samples = [];
    let frame = 0;
    function hide() {
      cancelAnimationFrame(frame); frame = 0; samples.length = 0;
      trail.forEach(ghost => { ghost.style.opacity = 0; });
    }
    function draw(time) {
      const latest = samples.at(-1);
      const age = Math.max(0, time - latest.time);
      if (age >= 360) { hide(); return; }
      let previousX = latest.x, previousY = latest.y;
      trail.forEach((ghost, index) => {
        const sampleTime = time - (index + 1) * 26;
        const before = samples.findLastIndex(sample => sample.time <= sampleTime);
        if (before < 0) { ghost.style.opacity = 0; return; }
        const point = samples[before];
        const next = samples[before + 1] || point;
        const fraction = next === point ? 0 : (sampleTime - point.time) / (next.time - point.time);
        const x = point.x + (next.x - point.x) * fraction;
        const y = point.y + (next.y - point.y) * fraction;
        if (Math.hypot(x - previousX, y - previousY) < 8) { ghost.style.opacity = 0; return; }
        ghost.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
        ghost.style.opacity = String((.85 - index * .075) * (1 - age / 360));
        previousX = x; previousY = y;
      });
      frame = requestAnimationFrame(draw);
    }
    function move(e) {
      if (e.pointerType !== 'mouse') return;
      const parent = e.target.closest?.('.rv-dialog') || document.body;
      if (trail[0].parentNode !== parent) { hide(); parent.append(...trail); }
      const time = performance.now();
      samples.push({ x: e.clientX, y: e.clientY, time });
      while (samples.length > 2 && samples[1].time < time - 250) samples.shift();
      if (!frame) frame = requestAnimationFrame(draw);
    }
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', hide);
    window.addEventListener('blur', hide);
    stopTrail = () => {
      hide(); window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', hide);
      window.removeEventListener('blur', hide); trail.forEach(ghost => ghost.remove());
    };
  }
  updateTrail(); enableTrail.addEventListener('change', updateTrail);
})();
