/**
 * Practice audio (team 12-12): plays the 2025 parayana recording of the chapter on
 * screen and keeps the chanters on the pointer, line by line.
 *
 * How it stays in step: PRACTICE_MARKS (practice-marks.js) holds, for every line of
 * chapters 1–18, the moment the 2025 chanters started that line. Each time the
 * pointer starts a line, the playback speed is set so the recording reaches the
 * NEXT line's mark exactly when the pointer gets there (the browser keeps the pitch).
 * The speed is worked out from what the pointer is about to do, so the recording
 * follows the BPM, Play / Pause, the śloka list, and the move into the next chapter.
 *
 * It starts switched off; the operator turns it on with the Practice Audio button,
 * and the choice is remembered.
 *
 * The recordings live in ../practice-audio/chNN.m4a. They are not in git; a build
 * without that folder simply shows "recordings not installed".
 */
(function () {
  'use strict';
  var MARKS = window.PRACTICE_MARKS || {};
  var $ = function (id) { return document.getElementById(id); };
  var btn = $('btn-practice-audio'), vol = $('practice-volume'), statusEl = $('practice-status');
  if (!btn || typeof animator === 'undefined' || typeof renderer === 'undefined') return;

  Object.keys(MARKS).forEach(function (ch) {
    var d = MARKS[ch]; d.idx = {};
    d.keys.forEach(function (k, i) { d.idx[k] = i; });
  });

  var P = window.__practice = {
    active: localStorage.getItem('practiceAudio') === 'on',   // off until the operator turns it on, so a real parayana never plays it by surprise
    muted: false,
    volume: Math.min(1, Math.max(0, parseFloat(localStorage.getItem('practiceAudioVolume') || '1'))),
    els: {}, missing: {}, log: [], recent: [],
    curCh: null, audio: null, d: null, lastKey: null, started: false
  };

  var OFF_TEXT = 'Off \u00b7 turn on to hear the 2025 chanters follow the pointer';

  function chId() { return String(dataLayer.getCurrentChapterId()); }
  function pageInfo() { var m = /(\d+) of (\d+)/.exec($('shloka-info').textContent); return m ? { page: +m[1] - 1, pages: +m[2] } : null; }
  function setStatus(s) { if (statusEl.textContent !== s) statusEl.textContent = s; }
  function paint() {
    btn.textContent = P.active ? '🔊 On' : '🔇 Off';
    btn.classList.toggle('active', P.active);
    vol.value = String(Math.round(P.volume * 100));
  }

  btn.addEventListener('click', function () {
    P.active = !P.active; localStorage.setItem('practiceAudio', P.active ? 'on' : 'off');
    if (!P.active) { Object.keys(P.els).forEach(function (k) { P.els[k].pause(); }); setStatus(OFF_TEXT); }
    paint();
  });
  vol.addEventListener('input', function () {
    P.volume = (parseInt(vol.value, 10) || 0) / 100; localStorage.setItem('practiceAudioVolume', String(P.volume));
    if (P.audio) P.audio.volume = P.volume;
  });

  function useChapter(ch) {
    var old = P.audio;
    P.curCh = ch; P.d = MARKS[ch] || null; P.lastKey = null; P.recent = []; P.audio = null;
    // Let the previous chapter's last breath finish, then make sure it is silent.
    if (old && !old.paused) setTimeout(function () { if (old !== P.audio) old.pause(); }, 2500);
    if (!P.d) return;
    if (!P.els[ch]) {
      var a = new Audio('../practice-audio/ch' + (ch.length < 2 ? '0' + ch : ch) + '.m4a');
      a.preload = 'auto'; a.preservesPitch = true;
      a.addEventListener('error', function () { P.missing[ch] = true; });
      P.els[ch] = a;
    }
    P.audio = P.els[ch];
  }

  // Wait, silent, at the first line of the page on screen.
  function arm(i) {
    var t = Math.max(0, P.d.S[i] - 0.03), a = P.audio;
    if (Math.abs(a.currentTime - t) > 0.02 && !a.seeking) { a.currentTime = t; a.playbackRate = 1; }
  }

  // Mirror the pointer: a paused pointer pauses the recording; a page that has not
  // started keeps the recording waiting at that page's first line.
  setInterval(function () {
    var ch = chId(); if (ch !== P.curCh) useChapter(ch);
    if (!P.active) { if (P.audio && !P.audio.paused) P.audio.pause(); setStatus(OFF_TEXT); return; }
    if (!P.d) { setStatus('No practice audio for this section'); return; }
    if (P.missing[ch]) { setStatus('Recordings not installed'); return; }
    var a = P.audio, st = animator.getState(), info = pageInfo();
    a.muted = P.muted; a.volume = P.volume;
    if (info && info.pages !== P.d.pages) { if (!a.paused) a.pause(); setStatus('Page layout differs — audio off for this chapter'); return; }
    if (st.currentIndex < 0 && a.paused) {
      var i = info ? P.d.idx[info.page + '_0'] : null; if (i != null) arm(i);
      if (!st.isPlaying) setStatus('Ready · Chapter ' + ch + ' · press Play');
      return;
    }
    if (!st.isPlaying) { if (!a.paused) a.pause(); return; }
    if (st.currentIndex >= 0 && a.paused && !a.ended && P.started) a.play().catch(function () {});   // resume after a pause
  }, 50);

  // What the pointer is about to spend on a line, from its start to the next line's start.
  function lineSeconds(ln) {
    var beats = 0, extra = 0, pause = 0, split = false, last = 0, els = renderer.getSyllableElements();
    // The animator steps over a page's leading mark (the "||" before "ōṃ tatsaditi") together
    // with the star right after it, so that star takes no time.
    var skipped = els.length > 1 && els[0].classList.contains('verse-marker') ? els[1] : null;
    for (var i = 0; i < els.length; i++) {
      var el = els[i], n = +(el.dataset.lineNum || 0); if (n > last) last = n;
      if (n !== ln || el === skipped || el.classList.contains('verse-marker')) continue;
      beats += parseFloat(el.dataset.beats) || 0; extra += parseFloat(el.dataset.extraMs) || 0;
      if (el.dataset.lineEnd) pause = parseFloat(el.dataset.lineEndPauseBeats) || 0;
      if (el.dataset.splitEnd) split = true;
    }
    if (split) pause = 0;                                                     // a split header line has no rest
    // + the few milliseconds the timers add per line in real time (more at a page turn)
    return ((beats + pause) * animator.getBeatMs() + extra) / 1000 + (ln === last ? 0.017 : 0.011);
  }

  function clampRate(r) { return Math.min(2, Math.max(0.5, r)); }

  var display = $('display');
  if (!display) return;
  new MutationObserver(function (muts) {
    if (!P.active || !P.audio || !P.d || chId() !== P.curCh || P.missing[P.curCh]) return;
    for (var m = 0; m < muts.length; m++) {
      var el = muts[m].target;
      if (!(el.classList && el.classList.contains('active')) || (muts[m].oldValue || '').split(' ').indexOf('active') !== -1) continue;
      var info = pageInfo(); if (!info || info.pages !== P.d.pages) continue;
      var ln = +(el.dataset.lineNum || 0), key = info.page + '_' + ln;
      if (P.lastKey === key) continue; P.lastKey = key;                        // first star of a new line only
      var i = P.d.idx[key]; if (i == null) continue;
      var a = P.audio, S = P.d.S;
      if (a.paused || a.ended || Math.abs(a.currentTime - S[i]) > 1.5) {       // fresh start, or the operator jumped: go to this line
        if (Math.abs(a.currentTime - (S[i] - 0.03)) > 0.05) a.currentTime = Math.max(0, S[i] - 0.03);
        a.muted = P.muted; a.volume = P.volume;
        a.play().catch(function () {}); P.started = true; P.recent = [];
      }
      var e = a.currentTime - S[i];                                            // + = recording is ahead of the pointer
      var src = (i + 1 < S.length ? S[i + 1] : P.d.end) - S[i], dur = lineSeconds(ln);
      var rate = clampRate((src - e) / dur); a.playbackRate = rate;
      if (ln === 0) {   // a new page may change the tempo (headers, colophon) just after its first star: look again
        (function (a, Si, src, t0, ln, curKey) {
          setTimeout(function () {
            if (P.lastKey !== curKey || a.paused) return;
            var left = lineSeconds(ln) - (performance.now() - t0) / 1000;
            if (left > 0.3) a.playbackRate = clampRate((src - (a.currentTime - Si)) / left);
          }, 60);
        })(a, S[i], src, performance.now(), ln, key);
      }
      P.log.push([P.curCh, key, +(-e).toFixed(3), +rate.toFixed(3), +dur.toFixed(3), +src.toFixed(3)]);
      if (P.log.length > 6000) P.log.shift();
      P.recent.push(-e); if (P.recent.length > 4) P.recent.shift();
      var avg = P.recent.reduce(function (x, y) { return x + y; }, 0) / P.recent.length;
      setStatus((Math.abs(avg) < 0.1 ? 'In step' : ('Pointer ' + Math.abs(avg).toFixed(1) + ' s ' + (avg > 0 ? 'ahead' : 'behind'))) +
        ' · recording at ' + Math.round(rate * 100) + '% speed');
    }
  }).observe(display, { subtree: true, attributes: true, attributeFilter: ['class'], attributeOldValue: true });

  paint();
})();
