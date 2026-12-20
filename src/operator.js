// operator.js — Operator window controller
// Runs animator, handles controls, sends state to projector via IPC
'use strict';

(function() {
  var currentPage = 0;
  var currentDisplayMode = 'asterisk';
  var projectorOpen = false;

  // --- Chant timing/tempo settings (operator-only, persisted in localStorage) ---
  // The standalone web app (index.html) keeps its own hardcoded defaults; this panel
  // only affects the Electron operator window.
  // Bumped whenever the team revises the DEFAULT values. Stored settings from an
  // older revision are migrated on load: per-section tempo overrides are dropped
  // (they were frozen pre-fill hints, see saveSettings), and pause/slow-down
  // values still at their OLD defaults are upgraded to the new defaults —
  // genuinely customized values are kept.
  var SETTINGS_REV = 6;

  var CHANT_DEFAULTS = {
    colophonBpmDrop: 20,     // internal-bpm slow-down for the closing slide + Sarvadharmān (default 5 BPM). Settings field is in BPM (×4).
    headerBpmDrop: 40,       // internal-bpm slow-down for chapter-opening header slides (default 10 BPM). Settings field is in BPM (×4), 5-BPM steps.
    countdownSeconds: 3,     // pre-play countdown length — team 07-24 (was 5)
    chapterGapSeconds: 3,    // gap between chapters before the countdown
    verseZoom: 80,           // projector verse-text zoom (%) — #34; team 12-16 (was 100)
    headerPauseBeats: 0,     // pause (mātrās) after each header line — #36.1; team 12-16 (was 3)
    anustubhBeats: 1.5,      // anuṣṭubh line-end pause (mātrās) in chapters 1–18 — team 12-16: the value the practice sessions run on (was 2.5, earlier 2)
    tristubhBeats: 2.5,      // triṣṭubh verse line-end pause (mātrās) — team 12-16 (was 3)
    uvacaBeats: 3,           // "... uvāca -" speaker-label line-end pause (mātrās) — team table 2026-07-15
    mahatmyamBeats: 3,       // Gita Mahātmyam verse line-end pause (mātrās) — section table
    lastSlokaPauseBeats: 3,  // pause after the LAST sloka of ch 1–18, before "om tatsaditi" (3–7) — team 12-16 (was 5)
    saramAratiCountdown: true, // countdown before Gita Sāram / Ārati recitation (OFF = header -> recitation directly)
    pacingVersion: 'B',      // team 12-16 (was C) · A = parayana baseline (even glide) · B = per-syllable dwell · C = mātrā stars, constant pointer
    headerWordGapMs: 0,      // pause (ms) after each WORD on chanted header lines — applies in version B only; 0 = off
    theme: 'light',          // projector theme: 'dark' (black bg) or 'light' (white bg) — #37; team 12-16 (was dark)
    fullscreenText: '',      // announcement text for the full-screen text box
    breakMinutes: 10,        // break timer duration (minutes)
    sectionBpm: {},          // chapterId -> internal BPM override; empty = use data defaultBpm
    otherAnustubhBeats: 1.5, // anuṣṭubh line-end pause (mātrās) in sections outside chapters 1–18 that have no pause of their own (Datta Stavam, Gita Sāram, Gita Ārati, Pūrṇam)
    sectionAnustubhBeats: {} // chapterId ('1'–'18') -> anuṣṭubh line pause (mātrās) for that chapter; empty = use anustubhBeats
  };

  function loadChantSettings() {
    var merged = {
      colophonBpmDrop: CHANT_DEFAULTS.colophonBpmDrop,
      headerBpmDrop: CHANT_DEFAULTS.headerBpmDrop,
      countdownSeconds: CHANT_DEFAULTS.countdownSeconds,
      chapterGapSeconds: CHANT_DEFAULTS.chapterGapSeconds,
      verseZoom: CHANT_DEFAULTS.verseZoom,
      headerPauseBeats: CHANT_DEFAULTS.headerPauseBeats,
      anustubhBeats: CHANT_DEFAULTS.anustubhBeats,
      otherAnustubhBeats: CHANT_DEFAULTS.otherAnustubhBeats,
      tristubhBeats: CHANT_DEFAULTS.tristubhBeats,
      uvacaBeats: CHANT_DEFAULTS.uvacaBeats,
      mahatmyamBeats: CHANT_DEFAULTS.mahatmyamBeats,
      lastSlokaPauseBeats: CHANT_DEFAULTS.lastSlokaPauseBeats,
      saramAratiCountdown: CHANT_DEFAULTS.saramAratiCountdown,
      pacingVersion: CHANT_DEFAULTS.pacingVersion,
      headerWordGapMs: CHANT_DEFAULTS.headerWordGapMs,
      theme: CHANT_DEFAULTS.theme,
      fullscreenText: CHANT_DEFAULTS.fullscreenText,
      breakMinutes: CHANT_DEFAULTS.breakMinutes,
      sectionBpm: {},
      sectionAnustubhBeats: {}
    };
    try {
      var raw = window.localStorage.getItem('gitaChantSettings');
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          if (typeof parsed.colophonBpmDrop === 'number') merged.colophonBpmDrop = parsed.colophonBpmDrop;
          if (typeof parsed.headerBpmDrop === 'number') merged.headerBpmDrop = parsed.headerBpmDrop;
          if (typeof parsed.countdownSeconds === 'number') merged.countdownSeconds = parsed.countdownSeconds;
          if (typeof parsed.chapterGapSeconds === 'number') merged.chapterGapSeconds = parsed.chapterGapSeconds;
          if (typeof parsed.verseZoom === 'number') merged.verseZoom = parsed.verseZoom;
          if (typeof parsed.headerPauseBeats === 'number') merged.headerPauseBeats = parsed.headerPauseBeats;
          if (typeof parsed.anustubhBeats === 'number') merged.anustubhBeats = parsed.anustubhBeats;
          if (typeof parsed.otherAnustubhBeats === 'number') {
            merged.otherAnustubhBeats = parsed.otherAnustubhBeats;
          } else if (typeof parsed.anustubhBeats === 'number' && parsed.anustubhBeats !== 2 && parsed.anustubhBeats !== 2.5) {
            // Store from before this setting existed. Up to v0.12.24 the one anuṣṭubh
            // pause also covered the other sections, so a value the operator chose
            // themselves (anything but the old defaults 2 and 2.5) carries over.
            merged.otherAnustubhBeats = parsed.anustubhBeats;
          }
          if (typeof parsed.tristubhBeats === 'number') merged.tristubhBeats = parsed.tristubhBeats;
          if (typeof parsed.uvacaBeats === 'number') merged.uvacaBeats = parsed.uvacaBeats;
          if (typeof parsed.mahatmyamBeats === 'number') merged.mahatmyamBeats = parsed.mahatmyamBeats;
          if (typeof parsed.lastSlokaPauseBeats === 'number') merged.lastSlokaPauseBeats = parsed.lastSlokaPauseBeats;
          if (typeof parsed.saramAratiCountdown === 'boolean') merged.saramAratiCountdown = parsed.saramAratiCountdown;
          if (parsed.pacingVersion === 'A' || parsed.pacingVersion === 'B' || parsed.pacingVersion === 'C') merged.pacingVersion = parsed.pacingVersion;
          else if (typeof parsed.perSyllableTiming === 'boolean') merged.pacingVersion = parsed.perSyllableTiming ? 'B' : 'A'; // legacy toggle
          if (typeof parsed.headerWordGapMs === 'number') merged.headerWordGapMs = parsed.headerWordGapMs;
          if (parsed.theme === 'dark' || parsed.theme === 'light') merged.theme = parsed.theme;
          if (typeof parsed.fullscreenText === 'string') merged.fullscreenText = parsed.fullscreenText;
          if (typeof parsed.breakMinutes === 'number') merged.breakMinutes = parsed.breakMinutes;
          if (parsed.sectionAnustubhBeats && typeof parsed.sectionAnustubhBeats === 'object') {
            for (var pk in parsed.sectionAnustubhBeats) {
              var pv = parsed.sectionAnustubhBeats[pk];
              if (Object.prototype.hasOwnProperty.call(parsed.sectionAnustubhBeats, pk) &&
                  /^(?:[1-9]|1[0-8])$/.test(pk) && typeof pv === 'number' && pv >= 0 && pv <= 12) {
                merged.sectionAnustubhBeats[pk] = pv;
              }
            }
          }
          var isCurrentRev = parsed.settingsRev === SETTINGS_REV;
          // Revisions 4, 5 and 6 differ only in pause / pacing-version defaults, so a
          // revision-4 or -5 store keeps everything else, including its section tempos.
          var isRev4Plus = isCurrentRev || parsed.settingsRev === 4 || parsed.settingsRev === 5;
          if (!isCurrentRev) {
            // Team 12-16: the defaults are now the settings the practice sessions run
            // on. A saved timing value still sitting at an OLD default moves to the new
            // one; a value the operator chose themselves is kept. Verse zoom and theme
            // depend on the screen and room, so saved ones are never touched.
            if (merged.anustubhBeats === 2 || merged.anustubhBeats === 2.5) merged.anustubhBeats = CHANT_DEFAULTS.anustubhBeats;  // → 1.5
            if (merged.tristubhBeats === 3) merged.tristubhBeats = CHANT_DEFAULTS.tristubhBeats;                    // 3 → 2.5
            if (merged.headerPauseBeats === 3) merged.headerPauseBeats = CHANT_DEFAULTS.headerPauseBeats;           // 3 → 0
            if (merged.lastSlokaPauseBeats === 5) merged.lastSlokaPauseBeats = CHANT_DEFAULTS.lastSlokaPauseBeats;  // 5 → 3
            if (merged.pacingVersion === 'C') merged.pacingVersion = CHANT_DEFAULTS.pacingVersion;                  // C → B
          }
          if (!isRev4Plus) {
            // Old-revision store: upgrade values still sitting at the old defaults.
            if (merged.uvacaBeats === 2) merged.uvacaBeats = CHANT_DEFAULTS.uvacaBeats;
            if (merged.headerBpmDrop === 20) merged.headerBpmDrop = CHANT_DEFAULTS.headerBpmDrop;
            if (merged.colophonBpmDrop === 0) merged.colophonBpmDrop = CHANT_DEFAULTS.colophonBpmDrop;
            if (merged.countdownSeconds === 5) merged.countdownSeconds = CHANT_DEFAULTS.countdownSeconds;  // 5 → 3, team 07-24
            if (merged.headerWordGapMs === 2) merged.headerWordGapMs = CHANT_DEFAULTS.headerWordGapMs;  // 2 → 0, team 09-02
          }
          if (isRev4Plus && parsed.sectionBpm && typeof parsed.sectionBpm === 'object') {
            for (var k in parsed.sectionBpm) {
              if (Object.prototype.hasOwnProperty.call(parsed.sectionBpm, k) && typeof parsed.sectionBpm[k] === 'number') {
                merged.sectionBpm[k] = parsed.sectionBpm[k];
              }
            }
          }
        }
      }
    } catch (e) {
      console.warn('Bad gitaChantSettings — using defaults:', e);
    }
    merged.settingsRev = SETTINGS_REV;
    return merged;
  }

  var chantSettings = loadChantSettings();

  function saveChantSettings() {
    try {
      window.localStorage.setItem('gitaChantSettings', JSON.stringify(chantSettings));
    } catch (e) {
      console.warn('Could not persist gitaChantSettings:', e);
    }
  }

  // Line-end pauses are data-driven (renderer sets dataset.lineEndPauseBeats), and
  // colophon-drop / countdown / chapter-gap / section-BPM are read at their use sites.
  // applyChantSettings pushes the projector verse-zoom (#34) to the projector and the
  // operator's own (hidden) display.
  function applyChantSettings() {
    var scale = (chantSettings.verseZoom || 100) / 100;
    sendToProjector('verse-zoom', { scale: scale });
    var disp = document.getElementById('display');
    if (disp) disp.style.setProperty('--verse-zoom', String(scale));
    // Line-end pause config — renderer encodes these into dataset.lineEndPauseBeats
    // at render time (#36.1 header pause; #36.2 meter-aware verse pauses).
    renderer.setPaceConfig({
      headerPauseBeats: chantSettings.headerPauseBeats,
      anustubhBeats: chantSettings.anustubhBeats,
      otherAnustubhBeats: chantSettings.otherAnustubhBeats,
      tristubhBeats: chantSettings.tristubhBeats,
      uvacaBeats: chantSettings.uvacaBeats,
      mahatmyamBeats: chantSettings.mahatmyamBeats,
      lastSlokaPauseBeats: chantSettings.lastSlokaPauseBeats,
      sectionAnustubhBeats: chantSettings.sectionAnustubhBeats,
      // A/B/C switch: A reproduces the v0.12.21 parayana behavior exactly
      // (even glide, no word gaps); B = per-syllable dwell; C = mātrā stars.
      pacingMode: chantSettings.pacingVersion,
      headerWordGapMs: chantSettings.pacingVersion !== 'A' ? chantSettings.headerWordGapMs : 0
    });
    // Version-scoped data: Sāram/Ārati verse ślokas (bcOnly) exist in B/C only.
    dataLayer.setPacingMode(chantSettings.pacingVersion);
    // The projector renders its own copy of every page, and versions differ in
    // STAR COUNTS (C: one per mātrā) — it must always share the operator's
    // pacing config or pointer indexes would land on the wrong element.
    sendToProjector('pace-config', {
      pacingMode: chantSettings.pacingVersion,
      headerWordGapMs: chantSettings.pacingVersion !== 'A' ? chantSettings.headerWordGapMs : 0
    });
    // Projector theme — dark (black bg) / light (white bg) — #37
    sendToProjector('theme', { theme: chantSettings.theme });
  }

  // The tempo the chapter should run at: set on chapter load (defaultBpm or current),
  // updated on manual BPM change. Colophon pages run at currentChapterBpm - colophonBpmDrop.
  var currentChapterBpm = 380;
  var closerSlowApplied = false;
  var currentPageBpmDrop = 0;   // internal-bpm drop currently applied to this page (colophon #5 or Samarpana sloka-4 #12)
  var chapterSelect = document.getElementById('chapter-select');
  var shlokaSelect = document.getElementById('shloka-select');

  // --- IPC helpers ---
  function sendToProjector(channel, data) {
    window.electronAPI.send(channel, data);
  }

  function syncProjectorPage() {
    sendToProjector('render-page', {
      chapter: dataLayer.getCurrentChapterId(),
      pageIndex: currentPage,
      displayMode: currentDisplayMode
    });
  }

  // --- Instruction data ---
  var INSTRUCTION_DATA = {
    folded_hands:      { image: '../img/instructions/folded-hands.png' },
    folded_hands_anim: { image: '../img/instructions/folded-hands.png' },
    namaskara_anim:    { image: '../img/instructions/image9.gif' },
    pranam:            { image: '../img/instructions/image7.gif' },  // GIF only \u2014 no text label per team 07-19
    sit_straight:      { text: 'Sit Straight', image: '../img/instructions/image3.gif' },
    increase_sruti:    { image: '../img/instructions/shruti-increase.png' },
    increase_volume:   { text: 'Increase Volume \uD83D\uDD0A', image: '../img/instructions/increase-volume.gif', autoDismissMs: 10000 },
    listen_sync:       { text: 'Listen & Sync\nwith Pace' },
    good_job:          { image: '../img/instructions/image6.gif' },
    decrease_sruti:    { image: '../img/instructions/image4.jpeg', image2: '../img/instructions/image5.gif', arrow: 'down' },
    stop:              { text: 'STOP', color: '#ff4444' },
    starting_soon:     { text: 'Sampoorna Bhagavad Gita\nParayana Starting Soon' },
    sitting_placement: { text: 'Sit directly in your square\nLabel should be in front of you' }
  };

  // --- Position display ---
  function updatePositionBar() {
    var chapterId = dataLayer.getCurrentChapterId();
    var chapterName = chapterSelect.options[chapterSelect.selectedIndex].textContent;
    document.getElementById('chapter-name').textContent = chapterName;

    var page = dataLayer.getPage(currentPage);
    var total = dataLayer.getPageCount();
    var shlokaText;
    if (page && page.isHeader) {
      shlokaText = 'Header';
    } else if (page && page.isCloser) {
      shlokaText = 'Closing';
    } else if (page && page.shlokaNum) {
      shlokaText = 'Shloka ' + page.shlokaNum;
    } else {
      shlokaText = 'Page ' + (currentPage + 1);
    }
    if (page && !page.isHeader && page.repeatTotal > 1) {
      shlokaText += ' (' + page.repeatPass + '/' + page.repeatTotal + ')';
    }
    document.getElementById('shloka-info').textContent = shlokaText + '  ·  ' + (currentPage + 1) + ' of ' + total;
  }

  // --- Shloka dropdown ---
  function populateShlokaDropdown() {
    while (shlokaSelect.firstChild) shlokaSelect.removeChild(shlokaSelect.firstChild);
    var pageCount = dataLayer.getPageCount();
    for (var i = 0; i < pageCount; i++) {
      var page = dataLayer.getPage(i);
      var opt = document.createElement('option');
      opt.value = i;
      if (page.isHeader) {
        opt.textContent = page.shlokaNum ? 'Header (Shloka ' + page.shlokaNum + ')' : 'Header';
      } else if (page.isCloser) {
        opt.textContent = 'Closing';
      } else {
        opt.textContent = page.shlokaNum ? 'Shloka ' + page.shlokaNum : 'Page ' + (i + 1);
      }
      if (!page.isHeader && page.repeatTotal > 1) {
        opt.textContent += ' (' + page.repeatPass + '/' + page.repeatTotal + ')';
      }
      shlokaSelect.appendChild(opt);
    }
  }

  // --- Chapter loading ---
  // blankProjector=true: for manual chapter selection — blank the projector so the header
  // only appears after the countdown. blankProjector=false: for auto-advance — show immediately.
  async function loadChapter(chapterId, blankProjector) {
    try {
      // Manual navigation aborts any in-flight start flow: a ticking countdown
      // or a pending Sāram/Ārati title-gap must not fire on the new section.
      cancelCountdown();
      manualTitlePending = false;
      renderer.invalidatePrefetch();
      var chData = await dataLayer.fetchChapter(chapterId);
      // Apply BPM for this section: a Settings override (internal bpm) wins over the
      // data defaultBpm. Sections without either keep the current running bpm.
      var override = chantSettings.sectionBpm[String(chapterId)];
      if (typeof override === 'number') {
        animator.setBpm(override);
        updateSpmDisplay();
      } else if (chData && chData.defaultBpm) {
        animator.setBpm(chData.defaultBpm);
        updateSpmDisplay();
      }
      // Capture the base tempo the chapter runs at (used to offset colophon pages).
      currentChapterBpm = animator.getState().bpm;
      closerSlowApplied = false;
      currentPageBpmDrop = 0;
      hardStopDoneFor = null;
      populateShlokaDropdown();
      currentPage = 0;
      showPage(0, blankProjector);
      chapterSelect.value = String(chapterId);
    } catch (err) {
      console.error('Load failed:', err);
    }
  }

  // Pages that carry the persistent Pranam mudra card: headers, colophons
  // (except ch18's long closer), sarvadharmān, Datta Stavam page 1 (the
  // salutations page — no shlokaNum; team 07-24 — its old timed cue fired at
  // chapter-load and auto-dismissed behind the countdown, so it was never
  // seen), and 18.66 / 18.78.
  function pageNeedsMudra(page, chId) {
    return !!(page && (page.isHeader ||
      (page.isCloser && chId !== '18') ||  // ch18's closing text is long — the mudra card overlapped it
      page.shlokaNum === 'sarvadharmān' ||
      (chId === 'datta_stavam' && !page.shlokaNum) ||
      (chId === '18' && (page.shlokaNum === '66' || page.shlokaNum === '78'))));
  }

  // --- Page display ---
  function showPage(index, blankProjector) {
    if (blankHoldActive) {
      blankHoldActive = false;
      projectorBlanked = false;
      sendToProjector('countdown', { number: 0 }); // release the Sāram/Ārati blank hold
    }
    animator.reset();
    sendToProjector('animation-reset');

    var chId = dataLayer.getCurrentChapterId();
    var page = dataLayer.getPage(index);
    if (!renderer.swapPrefetched(index, chId)) {
      if (!page) return;
      renderer.renderPage(page);
    }

    currentPage = index;
    updatePositionBar();
    shlokaSelect.value = currentPage;

    // Automatic per-page tempo offsets (internal bpm; 5 BPM = 20 internal bpm):
    //   #5:  the closing slide ("om tatsaditi") AND the Sarvadharmān recitation run at the
    //        chapter pace by default (colophonBpmDrop = 0); the operator can dial in a
    //        slow-down (in BPM) via Settings to ease those endings.
    //   #12: the two Samarpana "sloka 4" slides always run 5 BPM slower, automatically.
    //   Dhyana sloka 8 (śāntākāraṃ) runs at a fixed 70 BPM (internal 280) — expressed as
    //   an offset from the section base so the drop-restore bookkeeping stays uniform
    //   (the offset is NEGATIVE when the base is slower, e.g. Dhyana's default 60).
    // Restore the chapter base tempo when leaving any such page.
    var pageBpmDrop = 0;
    if (page && (page.isCloser || page.shlokaNum === 'sarvadharmān')) {
      pageBpmDrop = chantSettings.colophonBpmDrop;
    } else if (page && chId === 'kshama_prarthana' && page.shlokaNum === '4') {
      pageBpmDrop = 40; // 10 BPM
    } else if (page && chId === '0' && page.shlokaNum === '8') {
      pageBpmDrop = currentChapterBpm - 280; // fixed 70 BPM
    } else if (page && page.isHeader && !(page.lines && page.lines[0] && page.lines[0].sty === 'uh')) {
      // Chapter-opening header slides (fh/sh/th) chant headerBpmDrop slower (5-BPM
      // steps via Settings). Closing 'uh' headers keep the chapter pace.
      pageBpmDrop = chantSettings.headerBpmDrop;
    } else if (page && typeof page.bpmOffset === 'number') {
      // Per-slide tempo offset from data (e.g. Invocation santi page −20 = −5 BPM).
      pageBpmDrop = -page.bpmOffset;
    }
    if (pageBpmDrop !== 0) {
      animator.setBpm(currentChapterBpm - pageBpmDrop);
      closerSlowApplied = true;
      currentPageBpmDrop = pageBpmDrop;
      updateSpmDisplay();
    } else if (closerSlowApplied) {
      animator.setBpm(currentChapterBpm);
      closerSlowApplied = false;
      currentPageBpmDrop = 0;
      updateSpmDisplay();
    }

    if (blankProjector) {
      // Blank the projector now — header will appear after countdown
      sendToProjector('countdown', { number: -1 });
      projectorBlanked = true;
    } else {
      syncProjectorPage();
    }

    // Feedback #6 + #7: namaskara mudra while header lines animate, on the colophon
    // ("|| ōṃ tatsaditi ...") page, on each chapter's trailing sarvadharmān recitation,
    // and on 18.66 / 18.78. Auto-dismissed on other pages.
    // Only auto-shown cards are auto-dismissed — manual instructions survive page flips.
    var needsMudra = pageNeedsMudra(page, chId);
    // Folded-hands cue at the start of sloka 1 and sloka 2 of EVERY chapter:
    // auto-shown once per entry into the sloka (repeat passes of the same sloka
    // don't replay it; re-entering the sloka later does), auto-dismissed after
    // ~2 GIF loops or on leaving the page.
    // (No cue for Dhyana, Invocation Prayers, or Samarpana per the team.)
    // Datta Stavam: EVERY sloka shows the Pranam GIF instead (team 07-19) —
    // same trigger/timing as the sloka-1/2 cue, only the card differs.
    var isDattaSloka = chId === 'datta_stavam';
    var slokaGifKey = (page && !page.isHeader && (isDattaSloka ||
      ((page.shlokaNum === '1' || page.shlokaNum === '2') &&
       chId !== '0' && chId !== 'invocation_prayers' && chId !== 'kshama_prarthana')))
      ? chId + '/' + page.shlokaNum : null;
    if (needsMudra) {
      // Pranam añjali mudra for every mudra overlay site.
      var mudraKey = 'pranam';
      sendToProjector('show-instruction', INSTRUCTION_DATA[mudraKey]);
      instructionShowing = true;
      headerInstructionShowing = true;
    } else if (slokaGifKey && slokaGifKey !== lastSlokaGifKey) {
      sendToProjector('show-instruction', INSTRUCTION_DATA[isDattaSloka ? 'pranam' : 'folded_hands_anim']);
      instructionShowing = true;
      headerInstructionShowing = true;   // auto card — auto-dismissed on other pages
      if (slokaGifTimer) clearTimeout(slokaGifTimer);
      var thisGifKey = slokaGifKey;
      slokaGifTimer = setTimeout(function() {
        slokaGifTimer = null;
        // Only dismiss if OUR card is still the one showing.
        if (headerInstructionShowing && lastSlokaGifKey === thisGifKey) dismissInstruction();
      }, 3500);
    } else if (headerInstructionShowing) {
      dismissInstruction();
    }
    lastSlokaGifKey = slokaGifKey;

    // Pre-render next page
    var nextIdx = currentPage + 1;
    if (nextIdx < dataLayer.getPageCount()) {
      renderer.prefetchPage(nextIdx, chId);
    }
  }

  // --- Navigation ---
  async function nextPage() {
    if (currentPage < dataLayer.getPageCount() - 1) {
      showPage(currentPage + 1);
    } else {
      var nextId = dataLayer.getNextChapterId();
      if (nextId) {
        await loadChapter(nextId, false); // auto-advance: show immediately
      }
    }
  }

  // ▶ (next) button, team 12-20: move to the next slide AND start the pointer —
  // the same as pressing Next then Play. Held at a slide end (Hold slide): continue
  // exactly as that slide end would have (next slide, or the chapter-end flow).
  async function nextSlideAndPlay() {
    if (animator.releaseHold()) return;
    var before = dataLayer.getCurrentChapterId() + ':' + currentPage;
    await nextPage();
    if (dataLayer.getCurrentChapterId() + ':' + currentPage === before) return; // nothing to move to
    // A countdown or title flow already under way starts the pointer itself.
    if (countdownActive || manualTitlePending) return;
    playWithCountdown();
  }

  // --- Restart Chapter ---
  function restartChapter() {
    showPage(0);
  }

  // --- Countdown ---
  var countdownActive = false;
  // True while the projector sits behind the opaque blank overlay (countdown -1)
  // waiting for a countdown to reveal it. Selecting a specific sloka releases the
  // blank directly (aunty 07-24: jump-to-sloka after a chapter change must not
  // require the countdown flow); the Saram/Arati blank-hold is NOT released this
  // way — Play owns that.
  var projectorBlanked = false;
  // A manual Sāram/Ārati start is mid-flow (title showing, countdown/hold coming).
  var manualTitlePending = false;

  // holdBlankAtEnd: finish on the opaque blank (-1) instead of revealing (0) —
  // the overlay never drops, so no content can flash between countdown end and
  // whatever the callback sets up (Sāram/Ārati blank-hold, #07-24).
  // Where recitation begins after a title-before-countdown flow. Sections whose
  // page 0 is a display-only static title skip ONLY the title card(s) — a
  // chanted header that follows (Mahātmyam's "atha gītāmāhātmyam", #07-30) is
  // recited. Sections without a static title keep the old behavior of skipping
  // all leading header pages (their title already displayed pre-countdown).
  function firstRecitationPage() {
    var tot = dataLayer.getPageCount();
    var titleFlow = renderer.isStaticTitlePage(dataLayer.getPage(0));
    var fc = 0;
    while (fc < tot) {
      var p = dataLayer.getPage(fc);
      if (!p.isHeader) break;
      if (titleFlow && !renderer.isStaticTitlePage(p)) break; // chanted header — recite it
      fc++;
    }
    return fc;
  }

  var countdownInterval = null;
  // Abandon a running countdown (operator navigated away mid-transition) so its
  // ticks and completion callback can't fire on whatever loads next.
  function cancelCountdown() {
    if (countdownInterval) { clearInterval(countdownInterval); countdownInterval = null; }
    countdownActive = false;
  }

  function startCountdown(callback, holdBlankAtEnd) {
    if (countdownActive) return;
    countdownActive = true;
    var count = chantSettings.countdownSeconds;
    sendToProjector('countdown', { number: count });
    var interval = countdownInterval = setInterval(function() {
      count--;
      if (count <= 0) {
        clearInterval(interval);
        countdownInterval = null;
        countdownActive = false;
        if (holdBlankAtEnd) {
          sendToProjector('countdown', { number: -1, bare: true }); // pure black — no labels
          projectorBlanked = true;
        } else {
          projectorBlanked = false;
          sendToProjector('countdown', { number: 0 });
        }
        if (callback) callback();
      } else {
        sendToProjector('countdown', { number: count });
      }
    }, 1000);
  }

  function playWithCountdown() {
    if (blankHoldActive) {
      // Blank-hold after the Sāram/Ārati countdown: reveal and play directly —
      // the countdown already ran before the blank. Full showPage (not just a
      // sync) so the revealed page gets its normal cue cards back (the mudra
      // card was dismissed when the hold began).
      blankHoldActive = false;
      projectorBlanked = false;
      sendToProjector('countdown', { number: 0 });
      showPage(currentPage);
      animator.play();
      return;
    }
    if (currentPage === 0 && animator.getState().currentIndex < 0) {
      // Title-before-countdown sections started MANUALLY (chapter dropdown →
      // Play) mirror the auto-advance flow exactly: reveal the section TITLE
      // first, let it sit for the chapter gap, then countdown. Sāram/Ārati end
      // in the bare black hold (nothing plays until the operator presses Play
      // again, #07-25); the others (Samarpana, Datta Stavam, Invocation
      // Prayers, Gita Mahātmyam — #07-27) begin recitation directly at the
      // first content page.
      var secId = dataLayer.getCurrentChapterId();
      if (HEADER_BEFORE_COUNTDOWN[secId]) {
        // One flow at a time: ignore Play during the title gap OR the countdown
        // (re-entering would schedule a second reveal mid-countdown).
        if (manualTitlePending || countdownActive) return;
        manualTitlePending = true;
        // The black hold is version-A behavior only (team 08-30): in B/C the
        // sections carry verse content and render like any other section.
        var isHold = HOLD_BLANK_AFTER_COUNTDOWN[secId] === true && chantSettings.pacingVersion === 'A';
        syncProjectorPage(); // render the title behind the selection blank...
        setTimeout(function() {
          // ...and reveal it once the projector has had time to draw it —
          // unless the operator navigated away in the meantime.
          if (!manualTitlePending || dataLayer.getCurrentChapterId() !== secId) return;
          projectorBlanked = false;
          sendToProjector('countdown', { number: 0 });
        }, 300);
        var finish = function() {
          var fc = firstRecitationPage();
          var tot = dataLayer.getPageCount();
          if (isHold) {
            if (fc < tot) showPage(fc); // renders behind the still-opaque blank
            // Nothing may show over the hold — not even the mudra card (it floats
            // above the blank overlay). Title-only sections keep their header card
            // otherwise, since the fc loop finds no content page to switch to.
            if (headerInstructionShowing) dismissInstruction();
            blankHoldActive = true;
            projectorBlanked = true;
          } else {
            // Begin recitation directly at the first content page — the title
            // already had its display time before the countdown. Manual
            // sections (Sāram/Ārati in B/C) only SHOW the page: the presenter
            // drives with Next/Previous, the pointer stays off.
            if (fc < tot) showPage(fc);
            if (!inManualSection(secId)) animator.play();
          }
        };
        setTimeout(function() {
          manualTitlePending = false;
          // Operator navigated away during the title display — abandon the flow.
          if (dataLayer.getCurrentChapterId() !== secId || currentPage !== 0) return;
          // Same countdown-skip rule as the auto-advance path (Settings toggle,
          // Sāram/Ārati only).
          if (isHold && chantSettings.saramAratiCountdown === false) {
            sendToProjector('countdown', { number: -1, bare: true });
            projectorBlanked = true;
            finish();
          } else {
            startCountdown(finish, isHold);
          }
        }, Math.max(300, chantSettings.chapterGapSeconds * 1000));
        return;
      }
      // Blank projector, pre-render behind the blank, then countdown
      sendToProjector('countdown', { number: -1 });
      projectorBlanked = true;
      syncProjectorPage();
      startCountdown(function() {
        animator.play();
      });
    } else {
      // Manual sections: Play never starts the pointer — slides are advanced
      // with Next/Previous only.
      if (inManualSection(dataLayer.getCurrentChapterId())) return;
      animator.play();
    }
  }

  // --- BPM display ---
  var spmInput = document.getElementById('spm-input');

  function updateSpmDisplay() {
    spmInput.value = Math.round(animator.getState().bpm / 4);
  }

  // Record an operator's manual tempo change as the new chapter base tempo so the
  // per-page offset stays relative to the operator's chosen BPM. If a page slow-down
  // is currently applied (colophon #5 or Samarpana sloka-4 #12), the running bpm is
  // already dropped by currentPageBpmDrop, so add it back to recover the base tempo.
  function noteManualTempoChange() {
    var runningBpm = animator.getState().bpm;
    currentChapterBpm = runningBpm + currentPageBpmDrop;
  }

  spmInput.addEventListener('change', function() {
    var val = parseInt(spmInput.value, 10);
    if (!isNaN(val) && val > 0) {
      animator.setBpm(val * 4);
    }
    noteManualTempoChange();
    updateSpmDisplay();
  });

  spmInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
      spmInput.blur();
    }
    e.stopPropagation(); // prevent keyboard shortcuts while editing
  });

  // --- Hook into animator to send syllable updates to projector ---
  animator.setOnSyllableChange(function(index, state) {
    var beatMs = Math.round(60000 / animator.getState().bpm);
    var elems = renderer.getSyllableElements();
    var el = elems[index];
    var beats = el ? (parseInt(el.dataset.beats, 10) || 1) : 1;
    var extraMs = el ? (parseFloat(el.dataset.extraMs) || 0) : 0;
    sendToProjector('syllable-update', { index: index, state: state, beatMs: beatMs, durationMs: beats * beatMs + extraMs });
  });

  // --- Auto-advance: when animator reaches end of page, go to next and resume ---
  // Sections whose END is a hard stop: rendering pauses on the last page
  // (Datta Stavam per feedback #2; Ch 9 and Ch 18 stop after their trailing
  // sarvadharmān; Gita Sāram / Ārati are title-only sections that must wait
  // for a manual start). Pressing Play after the stop continues to the next
  // section (the stop fires once per arrival).
  // kshama_prarthana (Samarpana): stop on its last sloka-4 slide — Gita Sāram
  // must not begin without the operator (team 07-25).
  var HARD_STOP_CHAPTER_ENDS = { datta_stavam: true, '9': true, '18': true, kshama_prarthana: true, gita_saram: true, gita_arati: true };
  // Sections that pause after their opening header(s): the first verse page is
  // shown but waits for a manual Start.
  var STOP_AFTER_HEADER_SECTIONS = { gita_saram: true, gita_arati: true };
  // Sections whose title header is shown BEFORE the countdown (team flow):
  // section end -> gap -> title visible -> gap -> countdown -> playback.
  // 07-27: Datta Stavam, Invocation Prayers and Gita Mahātmyam join the flow
  // (title established ~3s, countdown, recitation begins at the first content page).
  var HEADER_BEFORE_COUNTDOWN = { kshama_prarthana: true, gita_saram: true, gita_arati: true,
    datta_stavam: true, invocation_prayers: true, gita_mahatmyam: true };
  var hardStopDoneFor = null; // chapter we already hard-stopped at (so Play can continue)
  var chapterTransitionPending = false; // a chapter-end transition (gap/countdown) is already scheduled
  // Sāram/Ārati flow: after their countdown the projector holds on a BLANK slide
  // until the operator acts (Play reveals and starts; any page change reveals).
  var HOLD_BLANK_AFTER_COUNTDOWN = { gita_saram: true, gita_arati: true };
  // Team 09-02: in versions B/C, Gita Sāram & Ārati are PRESENTER-DRIVEN —
  // no automatic pointer movement or auto-advance; the presenter flips slides
  // with Next/Previous. (Version A keeps its parayana behavior untouched.)
  var MANUAL_POINTER_OFF = { gita_saram: true, gita_arati: true };
  function inManualSection(chId) {
    return MANUAL_POINTER_OFF[chId] === true && chantSettings.pacingVersion !== 'A';
  }
  var blankHoldActive = false;

  animator.setOnAutoAdvance(async function() {
    var atChapterEnd = currentPage >= dataLayer.getPageCount() - 1;
    var chapterId = dataLayer.getCurrentChapterId();

    if (atChapterEnd) {
      // Feedback #2 + #7: namaskara mudra at every chapter end (auto-shown — may be
      // auto-dismissed by the gap timer or the next chapter's verse pages).
      sendToProjector('show-instruction', INSTRUCTION_DATA['pranam']);
      instructionShowing = true;
      headerInstructionShowing = true;

      // Hard stop at designated section ends — operator resumes manually.
      if (HARD_STOP_CHAPTER_ENDS[chapterId] && hardStopDoneFor !== chapterId) {
        hardStopDoneFor = chapterId;
        return; // stay paused on the last page; the next Play continues onward
      }

      // Re-entry guard: pressing Play while the end-of-chapter transition (gap /
      // header display / countdown) is already underway fired this handler again
      // and scheduled a DUPLICATE transition — which then computed "next chapter"
      // from the newly loaded section and skipped it (e.g. Samarpana jumped
      // straight to Gita Sāram). One transition at a time.
      if (chapterTransitionPending) return;
      chapterTransitionPending = true;

      // Inter-chapter gap, then countdown, then play (feedback #5).
      // Issue #29: the countdown ("Listen to Śruti") must precede the chapter's
      // first header line ("Oṃ Śrī Paramātmanē Namaḥ"). Load the next chapter
      // with the projector BLANKED (blankProjector=true) so the fh header stays
      // hidden behind the countdown overlay and is only revealed when the
      // countdown completes and play begins on page 0 (the fh header).
      var gapMs = chantSettings.chapterGapSeconds * 1000;
      setTimeout(async function() {
        chapterTransitionPending = false;
        if (dataLayer.getCurrentChapterId() !== chapterId) return; // operator navigated away meanwhile
        dismissInstruction();
        var nextId = dataLayer.getNextChapterId();
        if (!nextId) return; // no next chapter — stay stopped
        var headerFirst = HEADER_BEFORE_COUNTDOWN[nextId] === true;
        await loadChapter(nextId, !headerFirst); // header-first sections load UNBLANKED
        var newChapter = dataLayer.getCurrentChapterId();
        if (newChapter === chapterId) return; // chapter load failed — stay stopped
        if (headerFirst) {
          // Samarpana / Gita Sāram / Gita Ārati: the section title is visible now;
          // let it sit for the chapter gap, THEN countdown, then recitation.
          setTimeout(function() {
            if (dataLayer.getCurrentChapterId() !== nextId) return; // operator navigated away
            var beginRecitation = function() {
              // Sāram/Ārati: hold on a BLANK slide after the countdown — no text,
              // no pointer, nothing plays until the operator acts.
              if (HOLD_BLANK_AFTER_COUNTDOWN[nextId] && chantSettings.pacingVersion === 'A') {
                var fc = firstRecitationPage();
                var tot = dataLayer.getPageCount();
                if (fc < tot) showPage(fc); // pre-position so Play starts the first content page
                sendToProjector('countdown', { number: -1, bare: true }); // pure black — no labels
                if (headerInstructionShowing) dismissInstruction(); // no mudra card over the hold
                projectorBlanked = true;
                blankHoldActive = true;
                return;
              }
              // Begin recitation DIRECTLY at the first content page — the title
              // already had its display time before the countdown (replaying it
              // here read as "countdown -> header" to the team).
              var firstContent = firstRecitationPage();
              var total = dataLayer.getPageCount();
              if (firstContent < total) showPage(firstContent);
              syncProjectorPage();
              if (!inManualSection(nextId)) animator.play();
            };
            // Optional countdown skip (Settings) for Gita Sāram / Ārati only:
            // OFF = header -> recitation directly.
            var skipCountdown = (nextId === 'gita_saram' || nextId === 'gita_arati') &&
                                chantSettings.saramAratiCountdown === false;
            if (skipCountdown) beginRecitation();
            else startCountdown(beginRecitation);
          }, gapMs);
          return;
        }
        startCountdown(function() {
          // Reveal page 0 (fh header) and animate it as chanting begins.
          syncProjectorPage();
          animator.play();
        });
      }, gapMs);
      return;
    }

    // After the opening header(s) of designated sections, show the first verse
    // page but wait for a manual Start instead of auto-playing into it.
    var finishedPage = dataLayer.getPage(currentPage);
    var upcomingPage = dataLayer.getPage(currentPage + 1);
    if (STOP_AFTER_HEADER_SECTIONS[chapterId] && finishedPage && finishedPage.isHeader &&
        upcomingPage && !upcomingPage.isHeader) {
      await nextPage();
      return; // paused — presenter presses Start to begin the verses
    }

    // Mid-chapter pages (headers included): advance immediately — old 3s pranam pause removed.
    await nextPage();
    animator.play();
  });

  // --- Pace indicators ---
  function setPace(mode) {
    var btnSpeedup = document.getElementById('btn-speedup');
    var btnSlowdown = document.getElementById('btn-slowdown');
    btnSpeedup.classList.remove('active');
    btnSlowdown.classList.remove('active');

    if (mode === 'speedup') {
      btnSpeedup.classList.add('active');
      sendToProjector('spm-change', { indicator: '\u26A1' });
    } else if (mode === 'slowdown') {
      btnSlowdown.classList.add('active');
      sendToProjector('spm-change', { indicator: '\u270B' });
    } else {
      sendToProjector('spm-change', { indicator: null });
    }
  }

  // --- Bind controls ---
  document.getElementById('btn-play').addEventListener('click', function() { playWithCountdown(); });
  document.getElementById('btn-pause').addEventListener('click', function() { animator.pause(); });
  document.getElementById('btn-reset').addEventListener('click', function() {
    animator.reset();
    sendToProjector('animation-reset');
  });
  document.getElementById('btn-restart-chapter').addEventListener('click', function() { restartChapter(); });
  document.getElementById('btn-next').addEventListener('click', function() { nextSlideAndPlay(); });
  document.getElementById('btn-hold').addEventListener('click', function() {
    var h = animator.getHold();
    if (h.holding) return; // already waiting on the last syllable — ▶ continues
    animator.setHoldAtEnd(!h.armed);
  });
  animator.setOnHoldChange(function() {
    var h = animator.getHold();
    document.getElementById('btn-hold').classList.toggle('armed', h.armed || h.holding);
    document.getElementById('btn-next').classList.toggle('waiting', h.holding);
  });

  chapterSelect.addEventListener('change', function() { loadChapter(chapterSelect.value, true); });
  shlokaSelect.addEventListener('change', function() {
    var pageIndex = parseInt(shlokaSelect.value, 10);
    if (!isNaN(pageIndex) && pageIndex >= 0 && pageIndex < dataLayer.getPageCount()) {
      showPage(pageIndex);
      // Jump-to-sloka after a manual chapter change: the projector is still behind
      // the pre-countdown blank — reveal the selected page directly so Play starts
      // it without the countdown flow (aunty 07-24). Header selection (index 0)
      // keeps the blank so a normal Play → countdown → header start is preserved,
      // as does an actively running countdown.
      if (pageIndex > 0 && projectorBlanked && !countdownActive && !blankHoldActive) {
        projectorBlanked = false;
        sendToProjector('countdown', { number: 0 });
      }
    }
  });

  // BPM controls
  document.getElementById('bpm-up').addEventListener('click', function() {
    animator.setBpm(animator.getState().bpm + 20);
    noteManualTempoChange();
    updateSpmDisplay();
  });
  document.getElementById('bpm-down').addEventListener('click', function() {
    animator.setBpm(animator.getState().bpm - 20);
    noteManualTempoChange();
    updateSpmDisplay();
  });

  // Display mode
  document.querySelectorAll('.mode-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      document.querySelectorAll('.mode-btn').forEach(function(b) { b.classList.remove('selected'); });
      btn.classList.add('selected');
      currentDisplayMode = btn.dataset.mode;
      // #8: element indices differ between display modes (asterisk = per syllable,
      // english = per line), so carry the pointer across the re-render as a fraction
      // of its line — index + sub-element progress in, index + residual progress out.
      // Round trips are exact and playback continues from the same point.
      var state = animator.getState();
      var linePos = renderer.getLinePosition(state.currentIndex, state.progress);
      renderer.setMode(currentDisplayMode);
      if (state.currentIndex >= 0 && linePos) {
        var mapped = renderer.mapLinePosition(linePos);
        state.currentIndex = mapped.index;
        state.progress = mapped.progress;
      }
      animator.restore(state);
      sendToProjector('display-mode', { mode: currentDisplayMode });
      // Re-announce the active syllable so the projector pointer snaps to the right position
      var restoredState = animator.getState();
      if (restoredState.currentIndex >= 0) {
        var reBeatMs = Math.round(60000 / restoredState.bpm);
        var reElems = renderer.getSyllableElements();
        var reEl = reElems[restoredState.currentIndex];
        var reBeats = reEl ? (parseInt(reEl.dataset.beats, 10) || 1) : 1;
        sendToProjector('syllable-update', { index: restoredState.currentIndex, state: 'active', beatMs: reBeatMs, durationMs: reBeats * reBeatMs, progress: restoredState.progress });
      }
    });
  });

  // Pace indicator buttons
  var btnSpeedup = document.getElementById('btn-speedup');
  var btnSlowdown = document.getElementById('btn-slowdown');
  btnSpeedup.addEventListener('click', function() {
    setPace(btnSpeedup.classList.contains('active') ? 'none' : 'speedup');
  });
  btnSlowdown.addEventListener('click', function() {
    setPace(btnSlowdown.classList.contains('active') ? 'none' : 'slowdown');
  });
  document.getElementById('btn-clear-pace').addEventListener('click', function() { setPace('none'); });

  // Instruction dropdown
  var instructionShowing = false;
  var lastSlokaGifKey = null;   // chapter/sloka of the last folded-hands cue (sloka-1/2 gif)
  var slokaGifTimer = null;
  // True only when the card was auto-shown (header page / chapter end) — gates the
  // auto-dismiss in showPage so manual instructions survive page flips.
  var headerInstructionShowing = false;

  function dismissInstruction() {
    sendToProjector('dismiss-instruction');
    instructionShowing = false;
    headerInstructionShowing = false;
    document.getElementById('instruction-select').value = '';
  }

  var manualCardTimer = null;
  document.getElementById('instruction-select').addEventListener('change', function() {
    var key = this.value;
    if (!key) return;
    var data = INSTRUCTION_DATA[key];
    if (data) {
      sendToProjector('show-instruction', data);
      instructionShowing = true;
      headerInstructionShowing = false; // manual card — don't auto-dismiss on page change
      // Cards with autoDismissMs (e.g. Increase Volume) hide themselves after a
      // few seconds; other manual cards persist until dismissed.
      if (manualCardTimer) { clearTimeout(manualCardTimer); manualCardTimer = null; }
      if (data.autoDismissMs) {
        manualCardTimer = setTimeout(function() {
          manualCardTimer = null;
          if (instructionShowing && !headerInstructionShowing) dismissInstruction();
        }, data.autoDismissMs);
      }
    }
  });

  document.getElementById('btn-dismiss-instruction').addEventListener('click', function() {
    dismissInstruction();
  });

  // Projector button
  var projectorBtn = document.getElementById('btn-projector');
  projectorBtn.addEventListener('click', function() {
    if (projectorOpen) {
      window.electronAPI.send('close-projector');
    } else {
      window.electronAPI.send('open-projector');
    }
  });

  window.electronAPI.on('projector-status', function(data) {
    projectorOpen = data.open;
    projectorBtn.textContent = projectorOpen ? '\uD83D\uDCFA Close Projector' : '\uD83D\uDCFA Open Projector';
    if (projectorOpen) {
      // Re-apply blank overlay, then render behind it (maintain pre-play blank state)
      sendToProjector('countdown', { number: -1 });
      projectorBlanked = true;
      applyChantSettings(); // push current verse-zoom (#34) to the (re)opened projector
      syncProjectorPage();
      // Instruction cards don't survive a projector (re)open — the show-instruction
      // was sent before the window existed (e.g. app starts on Datta Stavam, THEN
      // the operator opens the projector). Re-send the persistent mudra card for
      // the current page; never over a Sāram/Ārati bare hold.
      if (!blankHoldActive && pageNeedsMudra(dataLayer.getPage(currentPage), dataLayer.getCurrentChapterId())) {
        sendToProjector('show-instruction', INSTRUCTION_DATA['pranam']);
        instructionShowing = true;
        headerInstructionShowing = true;
      }
    }
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', function(e) {
    // Don't intercept if user is typing in an input/select/textarea (space, R,
    // +/- and arrows are shortcuts — they must not fire while typing text).
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA') return;

    if (e.code === 'Space') {
      e.preventDefault();
      var state = animator.getState();
      if (state.isPlaying) {
        animator.pause();
      } else {
        playWithCountdown();
      }
    } else if (e.code === 'ArrowRight') {
      nextPage();
    } else if (e.code === 'ArrowLeft') {
      restartChapter();
    } else if (e.code === 'KeyR') {
      animator.reset();
      sendToProjector('animation-reset');
    } else if (e.key === '+' || e.key === '=') {
      animator.setBpm(animator.getState().bpm + 20);
      noteManualTempoChange();
      updateSpmDisplay();
    } else if (e.key === '-' || e.key === '_') {
      animator.setBpm(animator.getState().bpm - 20);
      noteManualTempoChange();
      updateSpmDisplay();
    } else if (e.code === 'Escape') {
      if (instructionShowing) {
        dismissInstruction();
      }
    }
  });

  // --- Settings panel ---
  var settingsOverlay = document.getElementById('settings-overlay');
  var settingsSectionList = document.getElementById('settings-section-list');
  var fldColophon = document.getElementById('set-colophon');
  var fldHeaderSlow = document.getElementById('set-header-slow');
  var fldCountdown = document.getElementById('set-countdown');
  var fldChapterGap = document.getElementById('set-chapter-gap');
  var fldVerseZoom = document.getElementById('set-verse-zoom');
  var fldHeaderPause = document.getElementById('set-header-pause');
  var fldAnustubh = document.getElementById('set-anustubh-pause');
  var fldOtherAnustubh = document.getElementById('set-other-anustubh-pause');
  var fldTristubh = document.getElementById('set-tristubh-pause');
  var fldUvaca = document.getElementById('set-uvaca-pause');
  var fldMahatmyam = document.getElementById('set-mahatmyam-pause');
  var fldTheme = document.getElementById('set-theme');

  // Build the per-section BPM rows once (label + number input keyed by chapterId).
  // Displayed value is BPM = internal bpm / 4 (matches the rest of the UI); we store
  // internal = BPM * 4. Section labels reuse the chapter dropdown's option text.
  // Chapters 1–18 also get a second input: that chapter's own anuṣṭubh line pause
  // (mātrās). Blank = the chapter follows the general "Anuṣṭubh line pause" field,
  // whose current value is shown as the placeholder.
  var sectionBpmInputs = {}; // chapterId -> input element
  var sectionPauseInputs = {}; // chapterId ('1'–'18') -> input element
  function isGitaChapterId(id) { return /^(?:[1-9]|1[0-8])$/.test(String(id)); }
  function refreshSectionPausePlaceholders() {
    var general = fldAnustubh ? clampNum(fldAnustubh.value, 0, 12, chantSettings.anustubhBeats) : chantSettings.anustubhBeats;
    for (var pid in sectionPauseInputs) {
      if (Object.prototype.hasOwnProperty.call(sectionPauseInputs, pid)) sectionPauseInputs[pid].placeholder = String(general);
    }
  }
  function buildSectionBpmRows() {
    while (settingsSectionList.firstChild) settingsSectionList.removeChild(settingsSectionList.firstChild);
    sectionBpmInputs = {};
    sectionPauseInputs = {};
    var labelById = {};
    for (var oi = 0; oi < chapterSelect.options.length; oi++) {
      labelById[chapterSelect.options[oi].value] = chapterSelect.options[oi].textContent;
    }
    var order = dataLayer.CHAPTER_ORDER;
    for (var i = 0; i < order.length; i++) {
      var id = order[i];
      var row = document.createElement('div');
      row.className = 'settings-section-row';

      var lbl = document.createElement('span');
      lbl.className = 'settings-section-name';
      lbl.textContent = labelById[id] || id;
      row.appendChild(lbl);

      var inp = document.createElement('input');
      inp.type = 'number';
      inp.min = '10';
      inp.max = '150';
      inp.step = '1';
      inp.placeholder = 'manual';
      inp.dataset.chapterId = id;
      row.appendChild(inp);

      sectionBpmInputs[id] = inp;

      if (isGitaChapterId(id)) {
        var pinp = document.createElement('input');
        pinp.type = 'number';
        pinp.min = '0';
        pinp.max = '12';
        pinp.step = '0.25';
        pinp.className = 'settings-section-pause';
        pinp.title = 'Anuṣṭubh line pause for this chapter (mātrās). Blank = the general value.';
        pinp.dataset.chapterId = id;
        row.appendChild(pinp);
        sectionPauseInputs[id] = pinp;
      } else {
        var spacer = document.createElement('span');
        spacer.className = 'settings-section-pause-spacer';
        row.appendChild(spacer);
      }
      settingsSectionList.appendChild(row);
    }
  }

  // Effective internal BPM for a section: Settings override, else data defaultBpm.
  // Returns null when neither is known (sections without a defaultBpm → "manual").
  // Internal bpm = display BPM × 4. Defaults per the parayana team's BPM/pause table
  // (2026-07-15 revision): Dhyana 60, Ch1 75, Ch2 80, Ch3–18 85, Datta Stavam 80,
  // Invocation 65, Mahātmyam 80, Kshama Prārthana 75. Keep in sync with each section's
  // data defaultBpm.
  var DATA_DEFAULT_BPM = {
    datta_stavam: 320, invocation_prayers: 260, '0': 240, '1': 300,
    '2': 320, '3': 340, '4': 340, '5': 340, '6': 340, '7': 340, '8': 340,
    '9': 340, '10': 340, '11': 340, '12': 340, '13': 340, '14': 340,
    '15': 340, '16': 340, '17': 340, '18': 340, gita_mahatmyam: 320,
    kshama_prarthana: 300, gita_saram: 320, gita_arati: 320
  };
  function effectiveSectionBpm(id) {
    if (typeof chantSettings.sectionBpm[id] === 'number') return chantSettings.sectionBpm[id];
    if (typeof DATA_DEFAULT_BPM[id] === 'number') return DATA_DEFAULT_BPM[id];
    return null;
  }

  // Populate all settings inputs from the current chantSettings.
  function refreshSettingsInputs() {
    fldColophon.value = chantSettings.colophonBpmDrop / 4;  // stored internal bpm → shown in BPM
    if (fldHeaderSlow) fldHeaderSlow.value = chantSettings.headerBpmDrop / 4;  // stored internal bpm → shown in BPM
    var fldSaramCd = document.getElementById('set-saram-arati-cd');
    if (fldSaramCd) fldSaramCd.value = chantSettings.saramAratiCountdown ? 'on' : 'off';
    var fldPacing = document.getElementById('set-pacing-version');
    if (fldPacing) fldPacing.value = chantSettings.pacingVersion;
    var fldWordGap = document.getElementById('set-header-word-gap');
    if (fldWordGap) fldWordGap.value = chantSettings.headerWordGapMs;
    if (fldFsText) fldFsText.value = chantSettings.fullscreenText || '';
    if (fldBreakMinutes) fldBreakMinutes.value = chantSettings.breakMinutes;
    fldCountdown.value = chantSettings.countdownSeconds;
    fldChapterGap.value = chantSettings.chapterGapSeconds;
    if (fldVerseZoom) fldVerseZoom.value = chantSettings.verseZoom;
    if (fldHeaderPause) fldHeaderPause.value = chantSettings.headerPauseBeats;
    if (fldAnustubh) fldAnustubh.value = chantSettings.anustubhBeats;
    if (fldOtherAnustubh) fldOtherAnustubh.value = chantSettings.otherAnustubhBeats;
    if (fldTristubh) fldTristubh.value = chantSettings.tristubhBeats;
    if (fldUvaca) fldUvaca.value = chantSettings.uvacaBeats;
    if (fldMahatmyam) fldMahatmyam.value = chantSettings.mahatmyamBeats;
    var fldLastSloka = document.getElementById('set-last-sloka-pause');
    if (fldLastSloka) fldLastSloka.value = chantSettings.lastSlokaPauseBeats;
    if (fldTheme) fldTheme.value = chantSettings.theme;
    for (var id in sectionBpmInputs) {
      if (!Object.prototype.hasOwnProperty.call(sectionBpmInputs, id)) continue;
      var internal = effectiveSectionBpm(id);
      sectionBpmInputs[id].value = (internal === null) ? '' : Math.round(internal / 4);
    }
    for (var pid in sectionPauseInputs) {
      if (!Object.prototype.hasOwnProperty.call(sectionPauseInputs, pid)) continue;
      var chPause = chantSettings.sectionAnustubhBeats[pid];
      sectionPauseInputs[pid].value = (typeof chPause === 'number') ? chPause : '';
    }
    refreshSectionPausePlaceholders();
  }

  function openSettings() {
    refreshSettingsInputs();
    settingsOverlay.style.display = 'flex';
  }
  function closeSettings() {
    settingsOverlay.style.display = 'none';
  }

  function clampNum(val, min, max, fallback) {
    var n = parseFloat(val);
    if (isNaN(n)) return fallback;
    return Math.max(min, Math.min(max, n));
  }

  function saveSettings() {
    var prevPacingVersion = chantSettings.pacingVersion;
    chantSettings.colophonBpmDrop = Math.round(clampNum(fldColophon.value, 0, 20, 0)) * 4;  // BPM field → internal bpm
    if (fldHeaderSlow) chantSettings.headerBpmDrop = Math.round(clampNum(fldHeaderSlow.value, 0, 20, CHANT_DEFAULTS.headerBpmDrop / 4) / 5) * 5 * 4;  // BPM field (5-BPM steps) → internal bpm
    var fldSaramCdS = document.getElementById('set-saram-arati-cd');
    if (fldSaramCdS) chantSettings.saramAratiCountdown = fldSaramCdS.value !== 'off';
    var fldPacingS = document.getElementById('set-pacing-version');
    if (fldPacingS) chantSettings.pacingVersion = (fldPacingS.value === 'A' || fldPacingS.value === 'B') ? fldPacingS.value : 'C';
    var fldWordGapS = document.getElementById('set-header-word-gap');
    if (fldWordGapS) chantSettings.headerWordGapMs = Math.round(clampNum(fldWordGapS.value, 0, 500, CHANT_DEFAULTS.headerWordGapMs));
    if (fldFsText) chantSettings.fullscreenText = fldFsText.value;
    if (fldBreakMinutes) chantSettings.breakMinutes = Math.round(clampNum(fldBreakMinutes.value, 1, 120, CHANT_DEFAULTS.breakMinutes));
    chantSettings.countdownSeconds = Math.round(clampNum(fldCountdown.value, 0, 15, CHANT_DEFAULTS.countdownSeconds));
    chantSettings.chapterGapSeconds = clampNum(fldChapterGap.value, 0, 15, CHANT_DEFAULTS.chapterGapSeconds);
    if (fldVerseZoom) chantSettings.verseZoom = Math.round(clampNum(fldVerseZoom.value, 50, 250, CHANT_DEFAULTS.verseZoom));
    if (fldHeaderPause) chantSettings.headerPauseBeats = clampNum(fldHeaderPause.value, 0, 12, CHANT_DEFAULTS.headerPauseBeats);
    if (fldAnustubh) chantSettings.anustubhBeats = clampNum(fldAnustubh.value, 0, 12, CHANT_DEFAULTS.anustubhBeats);
    if (fldOtherAnustubh) chantSettings.otherAnustubhBeats = clampNum(fldOtherAnustubh.value, 0, 12, CHANT_DEFAULTS.otherAnustubhBeats);
    if (fldTristubh) chantSettings.tristubhBeats = clampNum(fldTristubh.value, 0, 12, CHANT_DEFAULTS.tristubhBeats);
    if (fldUvaca) chantSettings.uvacaBeats = clampNum(fldUvaca.value, 0, 12, CHANT_DEFAULTS.uvacaBeats);
    if (fldMahatmyam) chantSettings.mahatmyamBeats = clampNum(fldMahatmyam.value, 0, 12, CHANT_DEFAULTS.mahatmyamBeats);
    var fldLastSlokaS = document.getElementById('set-last-sloka-pause');
    if (fldLastSlokaS) chantSettings.lastSlokaPauseBeats = clampNum(fldLastSlokaS.value, 3, 7, CHANT_DEFAULTS.lastSlokaPauseBeats);
    if (fldTheme) chantSettings.theme = (fldTheme.value === 'light') ? 'light' : 'dark';

    // Per-section BPM: store an override ONLY when it differs from the data
    // default. The panel pre-fills every row with the default as a hint, so
    // storing all filled rows froze the whole table at whatever the defaults
    // were at first save — future default updates could never show through.
    chantSettings.sectionBpm = {};
    for (var id in sectionBpmInputs) {
      if (!Object.prototype.hasOwnProperty.call(sectionBpmInputs, id)) continue;
      var raw = sectionBpmInputs[id].value;
      if (raw !== '' && raw !== null && !isNaN(parseFloat(raw))) {
        var spm = clampNum(raw, 10, 150, 95);
        var internal = Math.round(spm) * 4;
        if (internal !== DATA_DEFAULT_BPM[id]) {
          chantSettings.sectionBpm[id] = internal;
        }
      }
    }

    // Per-chapter anuṣṭubh line pause (chapters 1–18): a filled row is that
    // chapter's own pause; a blank row follows the general field.
    chantSettings.sectionAnustubhBeats = {};
    for (var pid in sectionPauseInputs) {
      if (!Object.prototype.hasOwnProperty.call(sectionPauseInputs, pid)) continue;
      var praw = sectionPauseInputs[pid].value;
      if (praw !== '' && praw !== null && !isNaN(parseFloat(praw))) {
        chantSettings.sectionAnustubhBeats[pid] = clampNum(praw, 0, 12, chantSettings.anustubhBeats);
      }
    }

    saveChantSettings();
    applyChantSettings();

    // If an EXPLICIT per-section override exists for the current chapter, re-apply it
    // immediately. With no override, leave the running tempo untouched — never pull
    // from DATA_DEFAULT_BPM here (that map is for panel pre-fill hints only), so a
    // live BPM nudge survives saving an unrelated setting.
    var curId = dataLayer.getCurrentChapterId();
    if (curId !== null) {
      var override = chantSettings.sectionBpm[String(curId)];
      if (typeof override === 'number') {
        animator.setBpm(override);
        currentChapterBpm = animator.getState().bpm;
        closerSlowApplied = false;
        currentPageBpmDrop = 0;
        updateSpmDisplay();
      }
    }

    // Re-render the current page so changed line-end pauses take effect immediately
    // (the renderer encodes pauses into dataset at render time) — but do it WITHOUT
    // resetting the pointer. Settings can be changed mid-session: the animation keeps
    // its position and resumes if it was playing. This mirrors the display-mode switch,
    // which preserves state via animator.getState()/restore() instead of the hard
    // animator.reset() inside showPage(). The projector keeps its current render (pause
    // tweaks don't change syllable indices, so it stays in sync as the operator drives
    // the ongoing animation); verse-zoom/theme were already pushed live by
    // applyChantSettings() above.
    // Version change while inside Sāram/Ārati: their PAGE LIST differs between
    // A (title only) and B/C (verse content) — reload the section fresh instead
    // of preserving position across incompatible page arrays.
    var curSecId = dataLayer.getCurrentChapterId();
    if (prevPacingVersion !== chantSettings.pacingVersion &&
        (curSecId === 'gita_saram' || curSecId === 'gita_arati')) {
      loadChapter(curSecId, true);
      closeSettings();
      return;
    }
    if (dataLayer.getCurrentChapterId() !== null && dataLayer.getPage(currentPage)) {
      var savedAnimState = animator.getState();
      // Pacing versions differ in element COUNTS (C: one star per mātrā), so the
      // position must be carried across the re-render as (line, fraction) — the
      // same mapping the display-mode toggle uses — not as a raw index.
      var savedLinePos = renderer.getLinePosition(savedAnimState.currentIndex, savedAnimState.progress);
      renderer.invalidatePrefetch();
      renderer.renderPage(dataLayer.getPage(currentPage));
      if (savedAnimState.currentIndex >= 0 && savedLinePos) {
        var remapped = renderer.mapLinePosition(savedLinePos);
        savedAnimState.currentIndex = remapped.index;
        savedAnimState.progress = remapped.progress;
      }
      animator.restore(savedAnimState);
      var reNextIdx = currentPage + 1;
      if (reNextIdx < dataLayer.getPageCount()) {
        renderer.prefetchPage(reNextIdx, dataLayer.getCurrentChapterId());
      }
    }

    closeSettings();
  }

  function resetSettings() {
    try { window.localStorage.removeItem('gitaChantSettings'); } catch (e) {}
    chantSettings = loadChantSettings(); // no stored key now → CHANT_DEFAULTS
    applyChantSettings();
    refreshSettingsInputs();
  }

  // --- Full-Screen Text Box + Break Timer (standalone; projector overlays) ---
  // Both are usable only while nothing is playing; if playback starts while one
  // is showing, it is hidden automatically so it never covers live recitation.
  var fldFsText = document.getElementById('set-fstext');
  var fldBreakMinutes = document.getElementById('set-break-minutes');
  var btnFsShow = document.getElementById('btn-fstext-show');
  var btnFsHide = document.getElementById('btn-fstext-hide');
  var btnFsClear = document.getElementById('btn-fstext-clear');
  var btnBreakStart = document.getElementById('btn-break-start');
  var btnBreakReset = document.getElementById('btn-break-reset');
  var fsTextShowing = false;
  var breakTimerShowing = false;

  btnFsShow.addEventListener('click', function() {
    if (animator.getState().isPlaying) return;
    var text = (fldFsText.value || '').trim();
    if (!text) return;
    chantSettings.fullscreenText = fldFsText.value;
    saveChantSettings();
    sendToProjector('fullscreen-text', { text: text });
    fsTextShowing = true;
  });
  btnFsHide.addEventListener('click', function() {
    sendToProjector('fullscreen-text', { text: null });
    fsTextShowing = false;
  });
  btnFsClear.addEventListener('click', function() {
    fldFsText.value = '';
    chantSettings.fullscreenText = '';
    saveChantSettings();
  });

  btnBreakStart.addEventListener('click', function() {
    if (animator.getState().isPlaying) return;
    var mins = Math.round(clampNum(fldBreakMinutes.value, 1, 120, CHANT_DEFAULTS.breakMinutes));
    fldBreakMinutes.value = mins;
    chantSettings.breakMinutes = mins;
    saveChantSettings();
    sendToProjector('break-timer', { action: 'start', seconds: mins * 60 });
    breakTimerShowing = true;
  });
  btnBreakReset.addEventListener('click', function() {
    sendToProjector('break-timer', { action: 'hide' });
    breakTimerShowing = false;
  });

  // Enablement poll: disable triggers during playback; auto-hide overlays if
  // playback starts while one is up.
  setInterval(function() {
    var playing = animator.getState().isPlaying;
    btnFsShow.disabled = playing;
    btnBreakStart.disabled = playing;
    if (playing && fsTextShowing) {
      sendToProjector('fullscreen-text', { text: null });
      fsTextShowing = false;
    }
    if (playing && breakTimerShowing) {
      sendToProjector('break-timer', { action: 'hide' });
      breakTimerShowing = false;
    }
  }, 500);

  buildSectionBpmRows();
  document.getElementById('btn-settings').addEventListener('click', openSettings);
  document.getElementById('btn-settings-save').addEventListener('click', saveSettings);
  document.getElementById('btn-settings-reset').addEventListener('click', resetSettings);
  if (fldAnustubh) fldAnustubh.addEventListener('input', refreshSectionPausePlaceholders);
  document.getElementById('btn-settings-close').addEventListener('click', closeSettings);
  settingsOverlay.addEventListener('click', function(e) {
    if (e.target === settingsOverlay) closeSettings(); // click backdrop to dismiss
  });

  // --- Init ---
  applyChantSettings();              // push pace config + theme before the first render
  loadChapter('datta_stavam', true); // start with blank projector until Play
})();
