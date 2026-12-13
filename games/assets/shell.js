/* Shared helpers for Vườn Trò Chơi games: storage, formatting, synthesized sound, icons, overlay, toast. */
(function () {
  const $ = id => document.getElementById(id);
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} },
    json(k) { try { return JSON.parse(this.get(k) || 'null'); } catch (e) { return null; } }
  };
  const fmt = t => { t = Math.floor(t || 0); return `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; };
  const fmtN = n => Number(n).toLocaleString('vi-VN');
  const wait = ms => new Promise(r => setTimeout(r, ms));

  const SVG = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${d}</svg>`;
  const ICONS = {
    undo: SVG('<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>'),
    restart: SVG('<path d="M3 12a9 9 0 1 0 2.6-6.4L3 8"/><path d="M3 3v5h5"/>'),
    grid: SVG('<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>'),
    hint: SVG('<path d="M9 18h6M10 21.5h4"/><path d="M12 2.5a6.5 6.5 0 0 0-3.8 11.8c.5.4.8 1 .8 1.7v.5h6v-.5c0-.7.3-1.3.8-1.7A6.5 6.5 0 0 0 12 2.5z"/>'),
    plus: SVG('<path d="M12 5v14M5 12h14"/>'),
    pause: SVG('<path d="M9 5v14M15 5v14"/>'),
    play: SVG('<path d="M7 4.5v15l12-7.5z"/>'),
    users: SVG('<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="17" cy="9" r="2.6"/><path d="M15.5 14.2A4.5 4.5 0 0 1 21 18.5"/>'),
    soundOn: SVG('<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9.5 9.5 0 0 1 0 13"/>'),
    soundOff: SVG('<path d="M11 5 6 9H3v6h3l5 4z"/><path d="m22 9-6 6M16 9l6 6"/>')
  };
  // <button data-icon="undo"> gets its svg; a .count badge inside is kept
  document.querySelectorAll('[data-icon]').forEach(b => { b.insertAdjacentHTML('afterbegin', ICONS[b.dataset.icon] || ''); });

  /* Sound: one shared on/off setting for every game */
  const sound = {
    on: store.get('vuon-rau-sound') !== 'off', ctx: null, defs: {},
    ensure() {
      if (!this.ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; this.ctx = new AC(); }
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return this.ctx;
    },
    tone(ctx, t0, freq, dur, type = 'triangle', vol = 0.16, slideTo = 0) {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, t0);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
      g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g).connect(ctx.destination); o.start(t0); o.stop(t0 + dur + 0.02);
    },
    play(name, arg) {
      if (!this.on) return;
      const def = this.defs[name] || BASE[name]; if (!def) return;
      const ctx = this.ensure(); if (!ctx) return;
      const t = ctx.currentTime + 0.01;
      def((dt, ...a) => this.tone(ctx, t + dt, ...a), arg);
    }
  };
  const BASE = {
    tap: T => T(0, 660, 0.06, 'triangle', 0.08),
    good: T => { T(0, 659.25, 0.1); T(0.06, 880, 0.14); },
    bad: T => T(0, 196, 0.2, 'square', 0.05, 123),
    win: T => [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, k) => T(k * 0.1, f, 0.24)),
    lose: T => [392, 329.63, 261.63].forEach((f, k) => T(k * 0.2, f, 0.3, 'triangle', 0.14))
  };
  function bindSound(btnId = 'btnSound') {
    const b = $(btnId); if (!b) return;
    b.innerHTML = ICONS.soundOn.replace('<svg', '<svg data-s="on"') + ICONS.soundOff.replace('<svg', '<svg data-s="off"');
    const paint = () => {
      b.setAttribute('aria-pressed', String(sound.on)); b.title = sound.on ? 'Tắt âm thanh' : 'Bật âm thanh';
      b.querySelector('[data-s="on"]').toggleAttribute('hidden', !sound.on);
      b.querySelector('[data-s="off"]').toggleAttribute('hidden', sound.on);
    };
    b.addEventListener('click', () => { sound.on = !sound.on; store.set('vuon-rau-sound', sound.on ? 'on' : 'off'); paint(); sound.play('tap'); });
    paint();
  }

  /* Overlay card: title, html body, optional extra node, action buttons [label, primary, fn] */
  function overlay(el) {
    return {
      get open() { return !el.hidden; },
      show(title, html, actions = [], extra = null) {
        el.innerHTML = '';
        const card = document.createElement('div'); card.className = 'card';
        card.innerHTML = `<h2>${title}</h2>` + (html || '');
        if (extra) card.appendChild(extra);
        if (actions.length) {
          const row = document.createElement('div'); row.className = 'actions';
          actions.forEach(([label, primary, fn]) => {
            const b = document.createElement('button'); b.type = 'button'; b.className = 'btn' + (primary ? ' primary' : ''); b.textContent = label;
            b.addEventListener('click', fn); row.appendChild(b);
          });
          card.appendChild(row);
        }
        el.appendChild(card); el.hidden = false;
        const first = card.querySelector('.actions .primary, .choice, .actions button'); if (first) first.focus({ preventScroll: true });
      },
      hide() { el.hidden = true; el.innerHTML = ''; }
    };
  }
  function toaster(el) {
    let timer = 0;
    return (html, ms = 1600) => { el.innerHTML = html; el.classList.add('show'); clearTimeout(timer); timer = setTimeout(() => el.classList.remove('show'), ms); };
  }
  const stars = n => `<div class="stars">${[1, 2, 3].map(k => `<span class="${k <= n ? '' : 'off'}">⭐</span>`).join('')}</div>`;
  const choices = (items, onPick) => {
    const box = document.createElement('div'); box.className = 'choices';
    items.forEach(it => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'choice';
      b.innerHTML = `<b>${it.title}</b><em>${it.note || ''}</em><span>${it.sub || ''}</span>`;
      b.addEventListener('click', () => onPick(it));
      box.appendChild(b);
    });
    return box;
  };

  window.Vuon = { $, store, fmt, fmtN, wait, ICONS, sound, bindSound, overlay, toaster, stars, choices };
})();
