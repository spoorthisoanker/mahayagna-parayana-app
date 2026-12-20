// shared.js — Extracted from index.html
// Contains: EMBEDDED_DHYANA, prosody, iastProsody, dataLayer, renderer, animator
// Used by both operator.html and projector.html
'use strict';

// ============================================================
// Embedded Data — Gita Dhyana Shlokas (Chapter 00)
// ============================================================
const EMBEDDED_DHYANA = {
  "name": "गीता  ध्यान  श्लोकाः",
  "chapterNum": "00",
  "defaultBpm": 240,
  "shloka": [
    {
      "shlokaNum": "",
      "entry": [
        {"startTime":"1.12327","endTime":"7.71510","swhtsp":"l","shlNbr":"00","sty":"fh","text":"ओं  श्री  परमात्मने नमः","iast":"ōṃ  śrī  paramātmanē namaḥ"},
        {"startTime":"8.22857","endTime":"13.4098","swhtsp":"","shlNbr":"00","sty":"th","text":"अथ गीता  ध्यान  श्लोकाः","iast":"atha gītā  dhyāna  ślōkāḥ"}
      ]
    },
    {
      "shlokaNum": "1",
      "meter": "tristubh",
      "entry": [
        {"startTime":"14.2367","endTime":"27.7249","swhtsp":"l","shlNbr":"00","sty":"","text":"ओं  पार्थाय  प्रतिबोधितां   भगवता","iast":"ōṃ  pārthāya  pratibōdhitāṃ   bhagavatā"},
        {"startTime":"14.2367","endTime":"27.7249","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"नारायणेन  स्वयं","iast":"nārāyaṇēna  svayaṃ"},
        {"startTime":"28.2384","endTime":"39.5845","swhtsp":"l","shlNbr":"00","sty":"","text":"व्यासेन  ग्रथितां  पुराणमुनिना","iast":"vyāsēna  grathitāṃ  purāṇamuninā"},
        {"startTime":"28.2384","endTime":"39.5845","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"मध्ये  महाभारतम् |","iast":"madhyē  mahābhāratam |"},
        {"startTime":"40.2547","endTime":"51.9404","swhtsp":"l","shlNbr":"00","sty":"","text":"अद्वैतामृतवर्षिणीं  भगवतीम्","iast":"advaitāmṛtavarṣiṇīṃ  bhagavatīm"},
        {"startTime":"40.2547","endTime":"51.9404","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"अष्टादशाध्यायिनीं","iast":"aṣṭādaśādhyāyinīṃ"},
        {"startTime":"52.5845","endTime":"63.9045","swhtsp":"l","shlNbr":"00","sty":"","text":"अम्ब  त्वाम्  अनुसन्दधामि","iast":"amba  tvām  anusandadhāmi"},
        {"startTime":"52.5845","endTime":"63.9045","swhtsp":"","shlNbr":"00","sty":"","cont":true,"text":"भगवद्गीते  भवद्वेषिणीम् ||","iast":"bhagavadgītē  bhavadvēṣiṇīm ||"}
      ]
    },
    {
      "shlokaNum": "2",
      "meter": "tristubh",
      "entry": [
        {"startTime":"64.4702","endTime":"77.0441","swhtsp":"l","shlNbr":"00","sty":"","text":"नमोऽस्तुते  व्यास  विशालबुद्धे","iast":"namō'stutē  vyāsa  viśālabuddhē"},
        {"startTime":"64.4702","endTime":"77.0441","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"फुल्लारविन्दायतपत्रनेत्र |","iast":"phullāravindāyatapatranētra |"},
        {"startTime":"77.6098","endTime":"89.9486","swhtsp":"l","shlNbr":"00","sty":"","text":"येन त्वया भारत तैलपूर्णः","iast":"yēna tvayā bhārata tailapūrṇaḥ"},
        {"startTime":"77.6098","endTime":"89.9486","swhtsp":"","shlNbr":"00","sty":"","cont":true,"text":"प्रज्वालितो ज्ञानमयः  प्रदीपः||","iast":"prajvālitō jñānamayaḥ  pradīpaḥ||"}
      ]
    },
    {
      "shlokaNum": "3",
      "meter": "anustubh",
      "entry": [
        {"startTime":"90.6188","endTime":"99.5878","swhtsp":"l","shlNbr":"00","sty":"","text":"प्रपन्नपारिजाताय","iast":"prapannapārijātāya"},
        {"startTime":"90.6188","endTime":"99.5878","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"तोत्रवेत्रैकपाणये |","iast":"tōtravētraikapāṇayē |"},
        {"startTime":"100.075","endTime":"109.802","swhtsp":"l","shlNbr":"00","sty":"","text":"ज्ञानमुद्राय  कृष्णाय","iast":"jñānamudrāya  kṛṣṇāya"},
        {"startTime":"100.075","endTime":"109.802","swhtsp":"","shlNbr":"00","sty":"","cont":true,"text":"गीतामृतदुहे  नमः ||","iast":"gītāmṛtaduhē  namaḥ ||"}
      ]
    },
    {
      "shlokaNum": "4",
      "meter": "anustubh",
      "entry": [
        {"startTime":"110.629","endTime":"119.519","swhtsp":"l","shlNbr":"00","sty":"","text":"वसुदेवसुतं  देवं","iast":"vasudēvasutaṃ  dēvaṃ"},
        {"startTime":"110.629","endTime":"119.519","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"कंसचाणूरमर्दनम् |","iast":"kaṃsacāṇūramardanam |"},
        {"startTime":"120.033","endTime":"130.203","swhtsp":"l","shlNbr":"00","sty":"","text":"देवकीपरमानन्दं","iast":"dēvakīparamānandaṃ"},
        {"startTime":"120.033","endTime":"130.203","swhtsp":"","shlNbr":"00","sty":"","cont":true,"text":"कृष्णं  वन्दे  जगद्गुरुम् ||","iast":"kṛṣṇaṃ  vandē  jagadgurum ||"}
      ]
    },
    {
      "shlokaNum": "5",
      "meter": "tristubh",
      "entry": [
        {"startTime":"130.926","endTime":"142.037","swhtsp":"l","shlNbr":"00","sty":"","text":"भीष्मद्रोणतटा  जयद्रथजला","iast":"bhīṣmadrōṇataṭā  jayadrathajalā"},
        {"startTime":"130.926","endTime":"142.037","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"गान्धारनीलोत्पला","iast":"gāndhāranīlōtpalā"},
        {"startTime":"142.55","endTime":"153.217","swhtsp":"l","shlNbr":"00","sty":"","text":"शल्यग्राहवती  कृपेण  वहनी","iast":"śalyagrāhavatī  kṛpēṇa  vahanī"},
        {"startTime":"142.55","endTime":"153.217","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"कर्णेन  वेलाकुला |","iast":"karṇēna  vēlākulā |"},
        {"startTime":"153.731","endTime":"163.536","swhtsp":"l","shlNbr":"00","sty":"","text":"अश्वत्थामविकर्णघोरमकरा","iast":"aśvatthāmavikarṇaghōramakarā"},
        {"startTime":"153.731","endTime":"163.536","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"दुर्योधनावर्तिनी","iast":"duryōdhanāvartinī"},
        {"startTime":"164.153","endTime":"175.108","swhtsp":"l","shlNbr":"00","sty":"","text":"सोत्तीर्णा  खलु  पाण्डवै   रणनदी","iast":"sōttīrṇā  khalu  pāṇḍavai   raṇanadī"},
        {"startTime":"164.153","endTime":"175.108","swhtsp":"","shlNbr":"00","sty":"","cont":true,"text":"कैवर्तकः  केशवः ||","iast":"kaivartakaḥ  kēśavaḥ ||"}
      ]
    },
    {
      "shlokaNum": "6",
      "meter": "tristubh",
      "entry": [
        {"startTime":"175.595","endTime":"185.635","swhtsp":"l","shlNbr":"00","sty":"","text":"पाराशर्यवचः  सरोजममलं","iast":"pārāśaryavacaḥ  sarōjamamalaṃ"},
        {"startTime":"175.595","endTime":"185.635","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"गीतार्थगन्धोत्कटं","iast":"gītārthagandhōtkaṭaṃ"},
        {"startTime":"186.488","endTime":"196.946","swhtsp":"l","shlNbr":"00","sty":"","text":"नानाख्यानककेसरं  हरिकथा","iast":"nānākhyānakakēsaraṃ  harikathā"},
        {"startTime":"186.488","endTime":"196.946","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"सम्बोधनाबोधितम् |","iast":"sambōdhanābōdhitam |"},
        {"startTime":"197.564","endTime":"207.735","swhtsp":"l","shlNbr":"00","sty":"","text":"लोके  सज्जनषट्पदैरहरहः","iast":"lōkē  sajjanaṣaṭpadairaharahaḥ"},
        {"startTime":"197.564","endTime":"207.735","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"पेपीयमानं  मुदा","iast":"pēpīyamānaṃ  mudā"},
        {"startTime":"208.248","endTime":"218.001","swhtsp":"l","shlNbr":"00","sty":"","text":"भूयाद्भारतपङ्कजं  कलिमल","iast":"bhūyādbhāratapaṅkajaṃ  kalimala"},
        {"startTime":"208.248","endTime":"218.001","swhtsp":"","shlNbr":"00","sty":"","cont":true,"text":"प्रध्वंसिनः   श्रेयसे ||","iast":"pradhvaṃsinaḥ   śrēyasē ||"}
      ]
    },
    {
      "shlokaNum": "7",
      "meter": "anustubh",
      "entry": [
        {"startTime":"218.723","endTime":"226.700","swhtsp":"l","shlNbr":"00","sty":"","text":"मूकं  करोति  वाचालं","iast":"mūkaṃ  karōti  vācālaṃ"},
        {"startTime":"218.723","endTime":"226.700","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"पङ्गुं  लङ्घयते  गिरिम् |","iast":"paṅguṃ  laṅghayatē  girim |"},
        {"startTime":"227.082","endTime":"235.529","swhtsp":"l","shlNbr":"00","sty":"","text":"यत्कृपा  तमहं  वन्दे","iast":"yatkṛpā  tamahaṃ  vandē"},
        {"startTime":"227.082","endTime":"235.529","swhtsp":"","shlNbr":"00","sty":"","cont":true,"text":"परमानन्दमाधवम् ||","iast":"paramānandamādhavam ||"}
      ]
    },
    {
      "shlokaNum": "8",
      "meter": "tristubh",
      "entry": [
        {"startTime":"236.251","endTime":"244.280","swhtsp":"l","shlNbr":"00","sty":"","text":"शान्ताकारं  भुजगशयनं","iast":"śāntākāraṃ  bhujagaśayanaṃ"},
        {"startTime":"236.251","endTime":"244.280","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"पद्मनाभं  सुरेशं","iast":"padmanābhaṃ  surēśaṃ"},
        {"startTime":"244.689","endTime":"252.509","swhtsp":"l","shlNbr":"00","sty":"","text":"विश्वाधारं  गगनसदृशं","iast":"viśvādhāraṃ  gaganasadṛśaṃ"},
        {"startTime":"244.689","endTime":"252.509","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"मेघवर्णं  शुभाङ्गम् |","iast":"mēghavarṇaṃ  śubhāṅgam |"},
        {"startTime":"253.022","endTime":"260.868","swhtsp":"l","shlNbr":"00","sty":"","text":"लक्ष्मीकान्तं   कमलनयनं","iast":"lakṣmīkāntaṃ   kamalanayanaṃ"},
        {"startTime":"253.022","endTime":"260.868","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"योगिहृद्ध्यानगम्यं","iast":"yōgihṛddhyānagamyaṃ"},
        {"startTime":"261.329","endTime":"268.678","swhtsp":"l","shlNbr":"00","sty":"","text":"वन्दे  विष्णुं  भवभयहरं","iast":"vandē  viṣṇuṃ  bhavabhayaharaṃ"},
        {"startTime":"261.329","endTime":"268.678","swhtsp":"","shlNbr":"00","sty":"","cont":true,"text":"सर्व लोकैकनाथम् ||","iast":"sarva lōkaikanātham ||"}
      ]
    },
    {
      "shlokaNum": "9",
      "meter": "tristubh",
      "entry": [
        {"startTime":"269.322","endTime":"279.284","swhtsp":"l","shlNbr":"00","sty":"","text":"यं  ब्रह्मावरुणेन्द्ररुद्रमरुतः","iast":"yaṃ  brahmāvaruṇēndrarudramarutaḥ"},
        {"startTime":"269.322","endTime":"279.284","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"स्तुन्वन्ति  दिव्यैः  स्तवैः","iast":"stunvanti  divyaiḥ  stavaiḥ"},
        {"startTime":"279.719","endTime":"289.994","swhtsp":"l","shlNbr":"00","sty":"","text":"वेदैः  साङ्गपदक्रमोपनिषदैः","iast":"vēdaiḥ  sāṅgapadakramōpaniṣadaiḥ"},
        {"startTime":"279.719","endTime":"289.994","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"गायन्ति   यं  सामगाः |","iast":"gāyanti   yaṃ  sāmagāḥ |"},
        {"startTime":"290.482","endTime":"300.025","swhtsp":"l","shlNbr":"00","sty":"","text":"ध्यानावस्थित  तद्गतेन  मनसा","iast":"dhyānāvasthita  tadgatēna  manasā"},
        {"startTime":"290.482","endTime":"300.025","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"पश्यन्ति  यं  योगिनः","iast":"paśyanti  yaṃ  yōginaḥ"},
        {"startTime":"300.434","endTime":"310.814","swhtsp":"l","shlNbr":"00","sty":"","text":"यस्यान्तं  न  विदुस्सुरासुरगणाः","iast":"yasyāntaṃ  na  vidussurāsuragaṇāḥ"},
        {"startTime":"300.434","endTime":"310.814","swhtsp":"","shlNbr":"00","sty":"","cont":true,"text":"देवाय  तस्मै  नमः ||","iast":"dēvāya  tasmai  namaḥ ||"}
      ]
    },
    {
      "shlokaNum": "10",
      "meter": "anustubh",
      "entry": [
        {"startTime":"311.38","endTime":"319.042","swhtsp":"l","shlNbr":"00","sty":"","text":"नारायणं  नमस्कृत्य","iast":"nārāyaṇaṃ  namaskṛtya"},
        {"startTime":"311.38","endTime":"319.042","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"नरञ्चैव  नरोत्तमम् |","iast":"narañcaiva  narōttamam |"},
        {"startTime":"319.478","endTime":"328.264","swhtsp":"l","shlNbr":"00","sty":"","text":"देवीं  सरस्वतीं  व्यासं","iast":"dēvīṃ  sarasvatīṃ  vyāsaṃ"},
        {"startTime":"319.478","endTime":"328.264","swhtsp":"","shlNbr":"00","sty":"","cont":true,"text":"ततो  जयमुदीरयेत् ||","iast":"tatō  jayamudīrayēt ||"}
      ]
    },
    {
      "shlokaNum": "11",
      "meter": "anustubh",
      "entry": [
        {"startTime":"328.829","endTime":"337.798","swhtsp":"l","shlNbr":"00","sty":"","text":"सच्चिदानन्दरूपाय","iast":"saccidānandarūpāya"},
        {"startTime":"328.829","endTime":"337.798","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"कृष्णायाक्लिष्टकारिणे |","iast":"kṛṣṇāyākliṣṭakāriṇē |"},
        {"startTime":"338.26","endTime":"347.072","swhtsp":"l","shlNbr":"00","sty":"","text":"नमो  वेदान्तवेद्याय","iast":"namō  vēdāntavēdyāya"},
        {"startTime":"338.26","endTime":"347.072","swhtsp":"","shlNbr":"00","sty":"","cont":true,"text":"गुरवे  बुद्धिसाक्षिणे||","iast":"guravē  buddhisākṣiṇē||"}
      ]
    },
    {
      "shlokaNum": "12",
      "meter": "anustubh",
      "entry": [
        {"startTime":"347.664","endTime":"357.129","swhtsp":"l","shlNbr":"00","sty":"","text":"सर्वोपनिषदो  गावः","iast":"sarvōpaniṣadō  gāvaḥ"},
        {"startTime":"347.664","endTime":"357.129","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"दोग्धा  गोपालनन्दनः |","iast":"dōgdhā  gōpālanandanaḥ |"},
        {"startTime":"357.695","endTime":"367.578","swhtsp":"l","shlNbr":"00","sty":"","text":"पार्थो  वत्सः  सुधीर्भोक्ता","iast":"pārthō  vatsaḥ  sudhīrbhōktā"},
        {"startTime":"357.695","endTime":"367.578","swhtsp":"","shlNbr":"00","sty":"","cont":true,"text":"दुग्धं  गीतामृतं  महत् ||","iast":"dugdhaṃ  gītāmṛtaṃ  mahat ||"}
      ]
    },
    {
      "shlokaNum": "13",
      "meter": "anustubh",
      "entry": [
        {"startTime":"368.353","endTime":"377.635","swhtsp":"l","shlNbr":"00","sty":"","text":"गीताशास्त्रमिदं  पुण्यं","iast":"gītāśāstramidaṃ  puṇyaṃ"},
        {"startTime":"368.353","endTime":"377.635","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"यः  पठेत्   प्रयतः  पुमान् |","iast":"yaḥ  paṭhēt   prayataḥ  pumān |"},
        {"startTime":"378.018","endTime":"386.856","swhtsp":"l","shlNbr":"00","sty":"","text":"विष्णोः   पदमवाप्नोति","iast":"viṣṇōḥ   padamavāpnōti"},
        {"startTime":"378.018","endTime":"386.856","swhtsp":"","shlNbr":"00","sty":"","cont":true,"text":"भयशोकादि  वर्जितः  ||","iast":"bhayaśōkādi  varjitaḥ  ||"}
      ]
    },
    {
      "shlokaNum": "14",
      "meter": "tristubh",
      "entry": [
        {"startTime":"387.5","endTime":"399.405","swhtsp":"l","shlNbr":"00","sty":"","text":"एकं  शास्त्रं  देवकीपुत्रगीतं","iast":"ēkaṃ  śāstraṃ  dēvakīputragītaṃ"},
        {"startTime":"387.5","endTime":"399.405","swhtsp":"l","shlNbr":"00","sty":"","cont":true,"text":"एको  देवो  देवकीपुत्र  एव |","iast":"ēkō  dēvō  dēvakīputra  ēva |"},
        {"startTime":"399.909","endTime":"410.706","swhtsp":"l","shlNbr":"00","sty":"","text":"एको  मन्त्रस्तस्य  नामानि  यानि","iast":"ēkō  mantrastasya  nāmāni  yāni"},
        {"startTime":"399.909","endTime":"410.706","swhtsp":"","shlNbr":"00","sty":"","cont":true,"text":"कर्माप्येकं  तस्य  देवस्य  सेवा ||","iast":"karmāpyēkaṃ  tasya  dēvasya  sēvā ||"}
      ]
    },
    {
      "shlokaNum": "15",
      "entry": [
        {"startTime":"411.22","endTime":"417.992","swhtsp":"l","shlNbr":"00","sty":"uh","text":"|| ओं   श्री कृष्णाय   परमात्मने  नमः ||","iast":"|| ōṃ   śrī kṛṣṇāya   paramātmanē  namaḥ ||"}
      ]
    }
  ]
};

// ============================================================
// Task 2: Sanskrit Prosody Engine
// ============================================================
const prosody = (function() {
  'use strict';

  // --- Unicode helpers for Devanagari ---
  function isConsonant(ch) {
    const c = ch.charCodeAt(0);
    return (c >= 0x0915 && c <= 0x0939) ||
           c === 0x0933 ||
           (c >= 0x0958 && c <= 0x095F);
  }

  function isVowel(ch) {
    const c = ch.charCodeAt(0);
    return (c >= 0x0904 && c <= 0x0914);
  }

  function isVowelSign(ch) {
    const c = ch.charCodeAt(0);
    return (c >= 0x093E && c <= 0x094C) ||
           (c >= 0x0962 && c <= 0x0963);
  }

  function isVirama(ch) {
    return ch === '\u094D';
  }

  function isAnusvara(ch) {
    return ch === '\u0902';
  }

  function isVisarga(ch) {
    return ch === '\u0903';
  }

  function isChandrabindu(ch) {
    return ch === '\u0901';
  }

  // Long vowels and their dependent (matra) forms
  const LONG_VOWELS = new Set(['आ', 'ई', 'ऊ', 'ॠ', 'ॡ', 'ए', 'ऐ', 'ओ', 'औ']);
  const LONG_VOWEL_SIGNS = new Set([
    '\u093E', // aa
    '\u0940', // ii
    '\u0942', // uu
    '\u0944', // RR
    '\u0963', // LL
    '\u0947', // e
    '\u0948', // ai
    '\u094B', // o
    '\u094C', // au
  ]);

  /**
   * splitSyllables(word) — Split a Devanagari word into syllable strings.
   *
   * Consonant: consume virama+consonant conjuncts, then vowel sign (or implicit 'a'),
   * then anusvara/visarga/chandrabindu = one syllable.
   * Standalone vowel: consume + anusvara/visarga = one syllable.
   * Skip non-Devanagari characters.
   */
  function splitSyllables(word) {
    const syllables = [];
    const chars = Array.from(word); // handle multi-code-unit chars properly
    let i = 0;

    while (i < chars.length) {
      const ch = chars[i];

      if (isConsonant(ch)) {
        // Start of a consonant-based syllable
        let syl = ch;
        i++;

        // Consume virama + consonant conjuncts
        while (i < chars.length && isVirama(chars[i])) {
          syl += chars[i]; // virama
          i++;
          if (i < chars.length && isConsonant(chars[i])) {
            syl += chars[i]; // next consonant in conjunct
            i++;
          }
        }

        // Consume vowel sign (matra) if present, otherwise implicit 'a'
        if (i < chars.length && isVowelSign(chars[i])) {
          syl += chars[i];
          i++;
        }

        // Consume anusvara, visarga, chandrabindu
        while (i < chars.length && (isAnusvara(chars[i]) || isVisarga(chars[i]) || isChandrabindu(chars[i]))) {
          syl += chars[i];
          i++;
        }

        syllables.push(syl);

      } else if (isVowel(ch)) {
        // Standalone vowel syllable
        let syl = ch;
        i++;

        // Consume anusvara, visarga, chandrabindu
        while (i < chars.length && (isAnusvara(chars[i]) || isVisarga(chars[i]) || isChandrabindu(chars[i]))) {
          syl += chars[i];
          i++;
        }

        syllables.push(syl);

      } else {
        // Skip non-Devanagari (spaces, punctuation, nukta, etc.)
        i++;
      }
    }

    return syllables;
  }

  /**
   * isGuru(syllable, nextSyllable) — Determine if a syllable is guru (heavy).
   *
   * Guru if:
   * - Contains a long vowel or long vowel sign
   * - Contains anusvara or visarga
   * - Next syllable starts with 2+ consonants (positional weight from conjunct)
   */
  function isGuru(syllable, nextSyllable) {
    const sylChars = Array.from(syllable);

    // Check for long vowel (independent form)
    for (const ch of sylChars) {
      if (LONG_VOWELS.has(ch)) return true;
    }

    // Check for long vowel sign (dependent matra)
    for (const ch of sylChars) {
      if (LONG_VOWEL_SIGNS.has(ch)) return true;
    }

    // Check for anusvara or visarga
    for (const ch of sylChars) {
      if (isAnusvara(ch) || isVisarga(ch)) return true;
    }

    // Check positional weight: next syllable starts with 2+ consonants
    if (nextSyllable) {
      const nextChars = Array.from(nextSyllable);
      let consonantCount = 0;
      for (const ch of nextChars) {
        if (isConsonant(ch)) {
          consonantCount++;
        } else if (isVirama(ch)) {
          // virama between consonants in conjunct — continue counting
          continue;
        } else {
          break;
        }
      }
      if (consonantCount >= 2) return true;
    }

    return false;
  }

  /**
   * analyzeLine(text) — Analyze a full line of Sanskrit text.
   *
   * Returns array of token objects:
   * { text, beats, isMarker, isGuru, wordEnd }
   *
   * Words "|" or "||" become markers with 2 or 4 beats.
   * Other words are split into syllables and classified.
   */
  function analyzeLine(text) {
    const words = text.split(/\s+/).filter(w => w.length > 0);
    const tokens = [];

    for (let wi = 0; wi < words.length; wi++) {
      const word = words[wi];

      // Check for verse markers: |, ||, and numbered sloka closers like ||1||
      // (same rule as the IAST engine, so the double danda after the 4th pada
      // renders in asterisk mode too)
      if (/^\|+$/.test(word) || /^\|\|\d+\|\|$/.test(word)) {
        tokens.push({
          text: word,
          beats: word.includes('||') ? 4 : 2,
          isMarker: true,
          isGuru: false,
          wordEnd: true
        });
        continue;
      }

      const syllables = splitSyllables(word);

      for (let si = 0; si < syllables.length; si++) {
        const syl = syllables[si];
        // Next syllable: within same word or first syllable of next non-marker word
        let nextSyl = null;
        if (si + 1 < syllables.length) {
          nextSyl = syllables[si + 1];
        } else {
          // Look at the next word's first syllable
          for (let nw = wi + 1; nw < words.length; nw++) {
            if (words[nw] !== '|' && words[nw] !== '||') {
              const nextWordSyls = splitSyllables(words[nw]);
              if (nextWordSyls.length > 0) {
                nextSyl = nextWordSyls[0];
              }
              break;
            }
          }
        }

        const guru = isGuru(syl, nextSyl);
        tokens.push({
          text: syl,
          beats: guru ? 2 : 1,
          isMarker: false,
          isGuru: guru,
          wordEnd: si === syllables.length - 1
        });
      }
    }

    // Pāda-end guru rule: syllable immediately before a marker is always guru
    for (let ti = 1; ti < tokens.length; ti++) {
      if (tokens[ti].isMarker && !tokens[ti - 1].isMarker) {
        tokens[ti - 1].isGuru = true;
        tokens[ti - 1].beats = 2;
      }
    }

    resegmentCodas(tokens);
    return tokens;
  }

  // Conjunct resegmentation (#07-30): the splitter attaches a whole conjunct to
  // the FOLLOWING syllable (अ|न्त|व|त्तु), but the chanted akṣaras close the
  // previous syllable with the conjunct's dead consonant (अन्|त|वत्|तु —
  // an|ta|vat|tu). Move ONE dead consonant (C + virāma) of a syllable-initial
  // cluster onto the previous syllable of the same word. DISPLAY-ONLY: token
  // count, beats, guru/laghu and word flags are untouched (the weights already
  // sat on the correct positions via the guru-by-position rule).
  function resegmentCodas(tokens) {
    for (let ti = 1; ti < tokens.length; ti++) {
      const prev = tokens[ti - 1];
      const cur = tokens[ti];
      if (cur.isMarker || prev.isMarker || prev.wordEnd) continue;
      const m = cur.text.match(/^([\u0915-\u0939\u0958-\u095F]\u094D)([\u0915-\u0939\u0958-\u095F].*)$/);
      if (m) {
        prev.text += m[1];
        cur.text = m[2];
      }
    }
  }

  return { splitSyllables, isGuru, analyzeLine };
})();

// ============================================================
// IAST/ISO 15919 Prosody Engine (for chapters without Devanagari)
// ============================================================
const iastProsody = (function() {
  'use strict';

  // Regex patterns for IAST character classification (case-insensitive matching)
  const VOWEL_RE = /^(ai|au|ā|ī|ū|ṝ|ḹ|ē|ō|a|i|u|ṛ|ḷ|e|o)/i;
  const CONSONANT_RE = /^(kh|gh|ch|jh|ṭh|ḍh|th|dh|ph|bh|k|g|ṅ|c|j|ñ|ṭ|ḍ|ṇ|t|d|n|p|b|m|y|r|l|v|ś|ṣ|s|h)/i;
  const ANUSVARA_RE = /^[ṁṃ]/;
  const VISARGA_RE = /^ḥ/;
  const LONG_VOWELS = new Set(['ā', 'ī', 'ū', 'ṝ', 'ḹ', 'ē', 'ō', 'ai', 'au', 'e', 'o']);

  function splitSyllables(word) {
    const syllables = [];
    let i = 0;
    const lower = word.toLowerCase();

    while (i < lower.length) {
      let m = lower.slice(i).match(CONSONANT_RE);
      if (m) {
        let syl = '';
        let sylLen = 0;
        // Consume consonant cluster
        while (i + sylLen < lower.length) {
          m = lower.slice(i + sylLen).match(CONSONANT_RE);
          if (!m) break;
          syl += word.slice(i + sylLen, i + sylLen + m[0].length);
          sylLen += m[0].length;
        }
        // Consume vowel
        m = lower.slice(i + sylLen).match(VOWEL_RE);
        if (m) {
          syl += word.slice(i + sylLen, i + sylLen + m[0].length);
          sylLen += m[0].length;
        }
        // Consume anusvara/visarga
        m = lower.slice(i + sylLen).match(ANUSVARA_RE) || lower.slice(i + sylLen).match(VISARGA_RE);
        if (m) {
          syl += word.slice(i + sylLen, i + sylLen + m[0].length);
          sylLen += m[0].length;
        }
        if (syl) syllables.push(syl);
        i += sylLen;
      } else {
        m = lower.slice(i).match(VOWEL_RE);
        if (m) {
          let syl = word.slice(i, i + m[0].length);
          let sylLen = m[0].length;
          let m2 = lower.slice(i + sylLen).match(ANUSVARA_RE) || lower.slice(i + sylLen).match(VISARGA_RE);
          if (m2) {
            syl += word.slice(i + sylLen, i + sylLen + m2[0].length);
            sylLen += m2[0].length;
          }
          syllables.push(syl);
          i += sylLen;
        } else {
          i++; // skip non-IAST character
        }
      }
    }
    return syllables;
  }

  function isGuru(syllable, nextSyllable) {
    const lower = syllable.toLowerCase();
    // Check for long vowel
    for (const v of LONG_VOWELS) {
      if (lower.includes(v)) return true;
    }
    // Check anusvara/visarga
    if (/[ṁṃḥ]/.test(lower)) return true;
    // Positional: next syllable starts with 2+ consonants
    if (nextSyllable) {
      const nextLower = nextSyllable.toLowerCase();
      let count = 0, j = 0;
      while (j < nextLower.length) {
        const cm = nextLower.slice(j).match(CONSONANT_RE);
        if (cm) { count++; j += cm[0].length; }
        else break;
      }
      if (count >= 2) return true;
    }
    return false;
  }

  function analyzeLine(text) {
    const words = text.split(/\s+/).filter(w => w.length > 0);
    const tokens = [];

    for (let wi = 0; wi < words.length; wi++) {
      const word = words[wi];
      // Verse markers: |, ||, ||1||, etc.
      if (/^\|+$/.test(word) || /^\|\|\d+\|\|$/.test(word)) {
        tokens.push({ text: word, beats: word.includes('||') ? 4 : 2, isMarker: true, isGuru: false, wordEnd: true });
        continue;
      }
      const syllables = splitSyllables(word);
      for (let si = 0; si < syllables.length; si++) {
        let nextSyl = null;
        if (si + 1 < syllables.length) {
          nextSyl = syllables[si + 1];
        } else {
          for (let nw = wi + 1; nw < words.length; nw++) {
            if (!/^\|/.test(words[nw])) {
              const ns = splitSyllables(words[nw]);
              if (ns.length > 0) nextSyl = ns[0];
              break;
            }
          }
        }
        const guru = isGuru(syllables[si], nextSyl);
        tokens.push({ text: syllables[si], beats: guru ? 2 : 1, isMarker: false, isGuru: guru, wordEnd: si === syllables.length - 1 });
      }
    }
    // Pāda-end guru rule
    for (let ti = 1; ti < tokens.length; ti++) {
      if (tokens[ti].isMarker && !tokens[ti - 1].isMarker) {
        tokens[ti - 1].isGuru = true;
        tokens[ti - 1].beats = 2;
      }
    }
    resegmentCodas(tokens);
    return tokens;
  }

  // Conjunct resegmentation (#07-30) — IAST twin of the Devanagari rule: a
  // syllable-initial consonant cluster gives its FIRST consonant to the previous
  // syllable of the same word (a|nta|va|ttu → an|ta|vat|tu; ka|rmā → kar|mā;
  // śā|stra → śās|tra). Aspirate digraphs (kh, gh, th, dh, ...) count as one
  // consonant. DISPLAY-ONLY: token count, beats and flags are untouched.
  const IAST_CONS_UNITS = ['kh','gh','ch','jh','ṭh','ḍh','th','dh','ph','bh',
    'ṅ','ñ','ṇ','ṭ','ḍ','ś','ṣ','ḷ','k','g','c','j','t','d','n','p','b','m',
    'y','r','l','v','s','h'];
  function leadingConsUnits(text) {
    const units = [];
    let rest = text;
    let matched = true;
    while (matched && rest) {
      matched = false;
      for (let ci = 0; ci < IAST_CONS_UNITS.length; ci++) {
        const c = IAST_CONS_UNITS[ci];
        if (rest.startsWith(c)) {
          units.push(c);
          rest = rest.slice(c.length);
          matched = true;
          break;
        }
      }
    }
    return { units: units, rest: rest };
  }
  function resegmentCodas(tokens) {
    for (let ti = 1; ti < tokens.length; ti++) {
      const prev = tokens[ti - 1];
      const cur = tokens[ti];
      if (cur.isMarker || prev.isMarker || prev.wordEnd) continue;
      const lead = leadingConsUnits(cur.text);
      if (lead.units.length >= 2) {
        prev.text += lead.units[0];
        cur.text = lead.units.slice(1).join('') + lead.rest;
      }
    }
  }

  return { splitSyllables, isGuru, analyzeLine };
})();

// ============================================================
// Task 3: Data Layer (lazy-load current + prefetch next)
// ============================================================
const dataLayer = (function() {
  'use strict';

  // Ordered list of all chapter IDs
  const CHAPTER_ORDER = [
    'datta_stavam', 'invocation_prayers', '0',
    '1','2','3','4','5','6','7','8','9',
    '10','11','12','13','14','15','16','17','18',
    'gita_mahatmyam', 'kshama_prarthana', 'gita_saram', 'gita_arati', 'purnam'
  ];

  let pages = [];
  let chapterName = '';
  let currentChapterId = null;
  const cache = {}; // chapterId -> parsed JSON data
  // Pacing version (A/B/C) — ślokas flagged bcOnly in the data (Gita Sāram /
  // Ārati verse content, team 08-30) exist only in versions B and C; version A
  // (the parayana base) keeps those sections title-only. The operator/projector
  // must re-fetch the chapter after changing this so pages are rebuilt.
  let pacingMode = 'B';
  function setPacingMode(mode) {
    if (mode === 'A' || mode === 'B' || mode === 'C') pacingMode = mode;
  }

  function groupIntoPages(shlokas) {
    const result = [];

    for (const shloka of shlokas) {
      if (shloka.bcOnly === true && pacingMode === 'A') continue;
      const headerEntries = shloka.entry.filter(e => e.sty === 'fh' || e.sty === 'sh' || e.sty === 'th' || e.sty === 'uh');
      const regularEntries = shloka.entry.filter(e => e.sty !== 'fh' && e.sty !== 'sh' && e.sty !== 'th' && e.sty !== 'uh');

      for (const hdr of headerEntries) {
        result.push({
          shlokaNum: shloka.shlokaNum,
          // staticTitle: per-entry display-only title card (e.g. Mahātmyam's
          // "gītāmāhātmyam" card, #07-30) — static text, no pointer, and the
          // recitation position skips it, unlike its chanted "atha..." header.
          lines: [{ text: hdr.text, iast: hdr.iast || '', swhtsp: hdr.swhtsp, sty: hdr.sty, staticTitle: hdr.staticTitle === true }],
          isHeader: true
        });
      }

      if (regularEntries.length > 0) {
        const page = {
          shlokaNum: shloka.shlokaNum,
          lines: regularEntries.map(e => ({ text: e.text, iast: e.iast || '', swhtsp: e.swhtsp, sty: e.sty, cont: e.cont, pauseBeats: e.pauseBeats })),
          isHeader: false,
          meter: shloka.meter,
          // Per-slide tempo offset (internal bpm) from data — e.g. Invocation santi page −20.
          bpmOffset: (typeof shloka.bpmOffset === 'number' ? shloka.bpmOffset : undefined)
        };
        // Colophon ("|| ōṃ tatsaditi ...") — leading || distinguishes it from
        // verse 17.23, which also begins with "ōṃ tatsaditi".
        const first = (page.lines[0].iast || page.lines[0].text || '');
        page.isCloser = /^\s*\|\|.*tatsaditi/.test(first) || /^\s*\|\|.*तत्सदिति/.test(first);
        const repeat = Math.max(1, parseInt(shloka.repeat, 10) || 1);
        for (let r = 0; r < repeat; r++) {
          result.push(Object.assign({}, page, {
            repeatPass: r + 1,
            repeatTotal: repeat
          }));
        }
      }
    }

    return result;
  }

  function chapterUrl(id) {
    const num = parseInt(id, 10);
    if (!isNaN(num) && num >= 1 && num <= 18) {
      return '../data/chapter_' + String(num).padStart(2, '0') + '.json';
    }
    // Named chapters: datta_stavam, sadguru_stavam, gita_mahatmyam, kshama_prarthana
    return '../data/' + id + '.json';
  }

  async function loadChapterData(id) {
    if (cache[id]) return cache[id];

    if (id === '0' || id === 0) {
      cache['0'] = EMBEDDED_DHYANA;
      return EMBEDDED_DHYANA;
    }

    const url = chapterUrl(id);
    const resp = await fetch(url);
    if (!resp.ok) throw new Error('HTTP ' + resp.status + ' loading ' + url);
    const data = await resp.json();
    cache[id] = data;
    return data;
  }

  function prefetch(id) {
    if (!cache[id]) {
      loadChapterData(id).catch(function() {});
    }
  }

  async function fetchChapter(id) {
    id = String(id);
    const data = await loadChapterData(id);
    currentChapterId = id;
    chapterName = data.name || '';
    pages = groupIntoPages(data.shloka || []);
    // Chapters 1–18: mark the LAST sloka page (the verse page right before the
    // "om tatsaditi" closer) so the renderer can apply the configurable
    // Pause-After-Last-Sloka (team 09-02) to its final line.
    var chNum = parseInt(id, 10);
    if (!isNaN(chNum) && chNum >= 1 && chNum <= 18) {
      for (var pi = 0; pi < pages.length - 1; pi++) {
        if (pages[pi + 1].isCloser && !pages[pi].isHeader && !pages[pi].isCloser) {
          pages[pi].lastSlokaOfChapter = true;
        }
      }
    }

    // Prefetch next chapter in background
    var idx = CHAPTER_ORDER.indexOf(id);
    if (idx >= 0 && idx < CHAPTER_ORDER.length - 1) {
      prefetch(CHAPTER_ORDER[idx + 1]);
    }

    return { name: chapterName, pageCount: pages.length, defaultBpm: data.defaultBpm || null };
  }

  function getPage(index) {
    if (index < 0 || index >= pages.length) return null;
    return pages[index];
  }

  function getPageCount() {
    return pages.length;
  }

  function getChapterName() {
    return chapterName;
  }

  function getCurrentChapterId() {
    return currentChapterId;
  }

  function getNextChapterId() {
    var idx = CHAPTER_ORDER.indexOf(currentChapterId);
    if (idx >= 0 && idx < CHAPTER_ORDER.length - 1) return CHAPTER_ORDER[idx + 1];
    return null;
  }

  function getPrevChapterId() {
    var idx = CHAPTER_ORDER.indexOf(currentChapterId);
    if (idx > 0) return CHAPTER_ORDER[idx - 1];
    return null;
  }

  return { fetchChapter, getPage, getPageCount, getChapterName, getCurrentChapterId, getNextChapterId, getPrevChapterId, setPacingMode, CHAPTER_ORDER };
})();

// ============================================================
// Task 4: UI Renderer
// ============================================================
const renderer = (function() {
  'use strict';

  let currentMode = 'asterisk';
  let currentPageData = null;
  let syllableElements = [];

  // Configurable pace (mātrās). Operator settings override these via setPaceConfig;
  // the standalone web app uses these defaults.
  //   headerPauseBeats — pause after each header line (separate from verse lines, #36.1)
  //   anustubhBeats / tristubhBeats — meter-aware verse line-end pause (#20/#21; tristubh 4.5 per #36.2)
  //   uvacaBeats — line-end pause after a speaker-label line ("... uvāca -"). Default 2
  //     (one guru, #26); configurable in the operator settings so it can be raised to a
  //     triṣṭubh-style 4-mātrā break for experimentation.
  // A page line may also carry an explicit `pauseBeats` that overrides the meter default (#36.3).
  //   mahatmyamBeats — Gita Mahātmyam verse line-end pause. Its verses are tagged
  //     triṣṭubh but sung at an anuṣṭubh-ish clip; this dedicated pause (default 2.5,
  //     #44) overrides the meter default for that section so it stops dragging.
  //   pacingMode — the A/B/C pacing version (team 07-30/08-30). Line totals are
  //     identical in all three — only the motion WITHIN a line changes:
  //     'A' — parayana baseline: one star per syllable, every star carries the
  //           line's AVERAGE beat value (even glide); English = one span per line.
  //     'B' — per-syllable: one star per syllable with its OWN guru/laghu weight
  //           (pointer dwells 2 mātrās on a guru); English = one span per
  //           syllable of the book text, same weights.
  //     'C' — mātrā stars: one star per MĀTRĀ (guru → 2 identical stars), every
  //           star worth exactly 1 mātrā — constant pointer motion; English
  //           renders as in B (book text untouched, pointer dwells).
  //   headerWordGapMs — tiny pause inserted after the last syllable of each WORD
  //     on chanted header lines (team 07-30: "atha · śrīmad · bhagavad ·  gītā"),
  //     plus a visible gap between the word groups of asterisks. Milliseconds,
  //     fixed (not tempo-scaled). 0 disables.
  //   lastSlokaPauseBeats — pause (mātrās) after the LAST sloka of each Gita
  //     chapter (1–18), before the "om tatsaditi" slide (team 09-02; 3–7, default 5).
  const paceConfig = { headerPauseBeats: 0, anustubhBeats: 1.5, tristubhBeats: 2.5, uvacaBeats: 3, mahatmyamBeats: 3, pacingMode: 'B', headerWordGapMs: 0, lastSlokaPauseBeats: 3, sectionAnustubhBeats: {}, otherAnustubhBeats: 1.5 };
  // Per-section line-pause overrides (parayana team's section table): Dhyana ('0') and
  // Invocation Prayers use gentler pauses (anuṣṭubh 1.5 / triṣṭubh 2.5). Every other
  // section uses the global paceConfig defaults (triṣṭubh 3, header 3).
  const SECTION_PAUSE_OVERRIDES = {
    '0':                { anustubhBeats: 1.5, tristubhBeats: 2.5 },
    invocation_prayers: { anustubhBeats: 1.5, tristubhBeats: 2.5 }
  };
  // Anuṣṭubh line pause: paceConfig.anustubhBeats — the operator's "Anuṣṭubh line
  // pause, chapters 1–18" setting — applies to the Gita chapters 1–18 (a chapter
  // can have its own value, paceConfig.sectionAnustubhBeats). Sections outside
  // chapters 1–18 that have no override above (Datta Stavam, Pūrṇam, Gita Sāram,
  // Gita Ārati) use paceConfig.otherAnustubhBeats, the "Anuṣṭubh line pause, other
  // sections" setting. Both default to 1.5 mātrās (team 12-16: the value the
  // practice sessions run on; 0.12.26–0.12.27 shipped 2.5, earlier versions 2).
  // For reference, the breath chanters take at the end of a pāda measured 0.42–0.49 s
  // in the 2025 and 2026 parayana recordings, which is about 2.5 mātrās at 85 BPM.
  function isGitaChapter(section) { return /^(?:[1-9]|1[0-8])$/.test(String(section)); }
  // Pacer pāda times: for the ślokas listed here each pāda's TOTAL time (glide
  // across the line + the pause after it) is the time the chanters took for that
  // pāda in the practice recordings of 13 December 2026 and, for the pādas added
  // or revised later, of 17 and 18 December 2026 (those were chanted with a
  // 1.5 mātrā pause; the values are converted to the same 2.5 mātrā basis). Values are mātrās at the chapter's default BPM (0.2 s
  // per mātrā at 75 BPM in chapter 1, 0.1765 s at 85 BPM in chapters 3–16), so
  // they scale with the BPM setting like every other line.
  // The recordings set only the LINE time (the glide across the pāda): line time
  // = the value below minus the pause the value was fitted with
  // (PACER_REF_PAUSE: 2.5 mātrās anuṣṭubh, 3 triṣṭubh, about the 0.44 s breath
  // the chanters take). The line-end pause is never taken from the recordings:
  // it is whatever the Settings say and is added after the line, so changing a
  // pause setting lengthens or shortens these pādas like every other line.
  // Works the same way in pacing versions A, B and C.
  // Key: '<chapter>:<śloka>'; one value per pāda, speaker labels (uvāca) not
  // counted and never changed; null = that pāda was not measured, left as is.
  const PACER_REF_PAUSE = { anustubh: 2.5, tristubh: 3 };
  const PACER_PADA_TIMES = {
    // chapter 1 (75 BPM): only the pādas that were 0.30 s or more away from the chanters (13 and 17 December recordings)
    '1:3': [null, null, 16.22, null],
    '1:5': [null, 15.66, null, null],
    '1:6': [null, 15.62, 18.23, null],
    '1:7': [14.94, null, null, null],
    '1:10': [14.44, 14.93, null, null],
    '1:11': [null, 16.17, null, null],
    '1:12': [null, null, null, 16.35],
    '1:22': [null, 15.86, null, null],
    '1:23': [null, 16.76, null, null],
    '1:26': [19.31, 13.75, null, 18.58],
    '1:27': [null, null, null, 16.75],
    '1:28': [null, 14.58, null, null],
    '1:33': [null, null, 13.92, null],
    '1:34': [17.4, 14.72, 19.17, null],
    '1:37': [null, 16.5, null, null],
    '1:38': [null, null, 12.82, 15.71],
    '1:39': [null, null, null, 17.2],
    '1:40': [null, 17.02, null, null],
    '1:41': [15.87, null, 16.82, null],
    '1:43': [null, null, null, 16.37],
    '1:44': [13.66, 13.82, null, null],
    '1:45': [null, 13.46, 15.87, 16.62],
    '1:46': [null, 17.54, null, null],
    // chapters 2–18 (chapter 2 at 80 BPM, the rest at 85): every pāda measured on 13 December; from the 17/18 December recordings (chapters 2–18)
    // only the pādas that were 0.30 s or more away from the chanters, plus eleven near-misses in chapter 12 (0.20–0.29 s)
    // and the ślokas where the chanters finished early and waited for the next śloka (21 in chapters 13–18, 48 in chapters 2–11): every pāda of
    // those from the voice, the last pāda as its sung length plus a normal breath (never the wait)
    '2:3': [17.58, null, null, null],
    '2:5': [null, null, null, 21.32],
    '2:6': [null, null, null, 22.78],
    '2:7': [null, null, 20.55, null],
    '2:8': [20.28, 22.64, 20.92, 21.36],
    '2:17': [null, 13.93, null, null],
    '2:21': [null, null, 15.82, null],
    '2:29': [19.21, 20.66, 20.15, 21.4],
    '2:32': [null, null, 17.34, null],
    '2:34': [null, 14.35, null, null],
    '2:35': [null, 18.54, null, null],
    '2:37': [16.6, 16.18, 17.76, 14.98],
    '2:38': [null, null, null, 17.81],
    '2:41': [null, null, 16.45, 14.92],
    '2:43': [null, 13.93, null, null],
    '2:44': [17.18, 14.08, 16.55, 14.41],
    '2:45': [15.87, 16.29, 17.91, 16.54],
    '2:47': [null, null, 17.39, null],
    '2:51': [null, null, null, 14.92],
    '2:53': [null, 16.24, null, null],
    '2:55': [14.35, 15.97, 18.75, 15.98],
    '2:56': [17.23, null, null, null],
    '2:58': [14.93, 16.45, 16.71, 15.98],
    '2:64': [null, 13.72, null, null],
    '2:65': [16.03, 15.25, 15.72, 14.57],
    '2:67': [13.99, 14.3, 13.94, 15.92],
    '2:70': [17.54, 18.89, 20.94, 22.77],
    '2:72': [null, null, null, 13.33],
    '3:6': [null, 13.5, null, null],
    '3:9': [null, 17.14, 14.93, 14.3],
    '3:10': [15.15, 15.44, 14.02, 16.22],
    '3:11': [16.85, 17.53, 15.95, 14.19],
    '3:12': [19.35, 17.48, 16.97, 16.4],
    '3:13': [15.83, 16.85, 17.25, 14.97],
    '3:14': [15.24, 15.8, 15.02, 13.12],
    '3:15': [15.74, 14.4, 15.86, 15.18],
    '3:29': [16.25, null, null, null],
    '3:37': [17.19, 13.96, 15.3, 13.28],
    '3:40': [15.69, 16.25, 17.08, 15.57],
    '3:43': [null, null, null, 13.79],
    '4:1': [15.13, 14.56, 15.69, 14.12],
    '4:6': [null, 15.45, null, null],
    '4:8': [null, 14.06, 17.31, null],
    '4:9': [15.4, 17.42, 16.75, 15.02],
    '4:10': [17.58, null, null, null],
    '4:14': [null, null, 16.19, null],
    '4:16': [null, null, null, 16.74],
    '4:21': [15.35, 14.57, 16.36, 15.79],
    '4:26': [17.36, 14.46, 16.25, 15.19],
    '4:31': [null, 14.45, null, null],
    '4:36': [14.52, 16.19, 16.36, 14.29],
    '5:4': [18.18, null, null, 13.77],
    '5:9': [29.2, null, null],
    '5:17': [null, 18.24, null, null],
    '5:20': [null, 16.33, 14.81, 15.2],
    '5:21': [17.19, 15.3, 16.85, 13.06],
    '5:22': [18.16, 14.53, 16.8, 14.53],
    '5:23': [16.57, 15.19, 17.36, 15.38],
    '5:24': [17.42, 16.29, 15.49, 15.38],
    '5:25': [15.71, 17.31, 18.44, 16.23],
    '5:26': [15.21, 14.8, 14.47, 14.97],
    '5:27': [17.46, 18.16, 16.34, 15.49],
    '6:9': [27.79, null, 13.09],
    '6:12': [16.54, 15.43, 15.86, 14.54],
    '6:13': [15.43, 14.81, 15.82, 13.69],
    '6:22': [null, 17.32, null, null],
    '6:24': [17.58, 17.59, 15.65, 13.76],
    '6:25': [12.47, null, null, null],
    '6:33': [19.01, 14.53, 16.57, 16.32],
    '6:34': [14.54, 12.91, 16.76, 12.75],
    '6:35': [15.32, 15.09, 16.29, 16.4],
    '6:36': [16.97, 14.98, 14.76, 16.29],
    '6:37': [15.66, 15.1, 15.21, 14.87],
    '6:38': [16.34, 13.57, 15.61, 14.98],
    '6:39': [16.32, 15.26, 16.15, 14.42],
    '6:40': [15.78, 14.93, 15.14, 14.53],
    '6:41': [null, 17.82, null, null],
    '6:42': [14.7, 13.47, 14.15, 16.19],
    '6:45': [14.37, 17.09, 15.2, 14.36],
    '7:8': [null, 15.77, null, null],
    '7:12': [18.44, 16.68, 16.34, 14.53],
    '7:13': [14.75, 16.82, 15.76, 14.86],
    '7:14': [14.87, 14.02, 15.66, 16.4],
    '7:15': [17.25, 16.46, 16.85, 16.63],
    '7:16': [14.7, 12.83, 16.63, 13.57],
    '7:17': [16.68, 14.64, 15.14, 13.57],
    '7:18': [15.66, 16.5, 15.27, 16.45],
    '7:19': [16.23, 16.17, 14.81, 15.66],
    '7:20': [19.35, 16.57, 14.59, 14.25],
    '7:21': [17.53, 13.23, 15.55, 14.41],
    '7:22': [15.78, 15.04, 14.07, 14.24],
    '7:23': [15.55, 15.65, 16.34, null],
    '7:28': [null, 15.65, 18.72, null],
    '8:6': [null, null, 17.31, null],
    '8:7': [17.48, 13.69, 15.08, 15.57],
    '8:10': [21.35, null, null, null],
    '8:12': [null, null, null, 15.85],
    '8:13': [null, 15.03, 15.89, 13.95],
    '8:14': [13.96, 15.44, 15.61, 15.15],
    '8:15': [14.53, 14.01, 16.29, 16.51],
    '8:16': [17.14, 13.51, 14.3, 13.62],
    '8:17': [12.99, 14.98, 15.44, 17.36],
    '8:18': [18.44, 13, 15.72, null],
    '8:22': [null, 14.75, null, null],
    '8:24': [null, 15.85, null, null],
    '8:25': [null, 15.57, null, null],
    '8:28': [null, 19.28, null, null],
    '9:3': [18.32, null, null, null],
    '9:6': [null, 16.41, null, null],
    '9:11': [null, 14.35, 16, 13.39],
    '9:12': [18.16, 16.68, 16.06, 15.32],
    '9:13': [16.82, 15.7, 13.4, 15.82],
    '9:14': [14.59, 15.44, 15.61, 14.81],
    '9:15': [16, 15.1, 14.98, 14.58],
    '9:16': [14.53, 13.39, 15.03, 13.1],
    '9:17': [13.62, 17.48, 16.91, 14.13],
    '9:18': [16.8, 14.69, 13.45, null],
    '9:23': [18.32, null, null, null],
    '9:25': [null, 16.54, null, 15.24],
    '9:28': [null, 17.71, null, null],
    '9:33': [null, null, null, 14.85],
    '10:3': [null, 13.79, null, null],
    '10:9': [null, 13.9, null, null],
    '10:12': [null, 14.67, null, null],
    '10:13': [null, null, 17.18, null],
    '10:15': [15.24, 14.8, 14.8, 13.52],
    '10:16': [null, null, 15.73, null],
    '10:21': [null, 14.23, null, null],
    '10:23': [null, 16.23, null, null],
    '10:25': [null, null, 17.41, null],
    '10:29': [16.02, 14.79, 16.41, 13.9],
    '10:31': [null, null, 16.41, null],
    '10:34': [null, 14.12, null, null],
    '10:38': [null, 14.23, null, null],
    '11:6': [16.77, null, 14.7, 14.84],
    '11:7': [14.84, 13.84, 13.54, 16.42],
    '11:8': [14.9, 14.91, 15.93, 15.09],
    '11:9': [15.14, 16.4, 16.46, 13.94],
    '11:10': [12.1, 13.9, 13.11, 17.47],
    '11:11': [14.42, 15.6, 15.6, 16.4],
    '11:12': [13.33, 13.62, 15.43, 15.55],
    '11:15': [19.7, 20.25, 20.64, 22.14],
    '11:17': [18.98, 22.98, 23.98, 21.03],
    '11:18': [null, 19.3, null, null],
    '11:24': [null, 19.97, null, null],
    '11:25': [20.09, 20.43, 19.48, 19.26],
    '11:28': [20.48, 18.48, 20.48, 19.37],
    '11:29': [19.87, 20.26, 20.15, 19.92],
    '11:30': [19.13, null, null, null],
    '11:31': [21.32, 19.2, 21.37, 19.91],
    '11:32': [19.31, 20.09, 20.04, 23.88],
    '11:33': [null, 21.64, null, null],
    '11:34': [20.93, 21.14, 22.04, 20.19],
    '11:36': [20.31, 18.7, 19.87, 20.15],
    '11:37': [18.97, 19.31, null, null],
    '11:38': [null, 19.58, 22.21, 20.15],
    '11:39': [19.37, 18.7, 20.37, 20.26],
    '11:40': [18.31, 19.03, 19.7, 21.65],
    '11:42': [null, null, 19.31, null],
    '11:43': [19.14, 19.97, 22.1, 20.76],
    '11:44': [18.42, null, null, null],
    '11:45': [20.26, 19.2, 20.04, 20.26],
    '11:46': [18.3, 20.76, 19.92, 20.2],
    '11:47': [18.59, 20.8, 21.04, 21.64],
    '11:48': [19.87, 19.7, 20.31, 20.48],
    '11:49': [19.87, 21.64, 20.54, 19.76],
    '11:50': [null, null, null, 22.65],
    '11:55': [15.56, 16.56, 16.5, 12.94],
    '12:1': [null, null, null, 18.64],
    '12:2': [null, null, 17.48, null],
    '12:3': [null, null, null, 13.96],
    '12:4': [null, null, null, 16.2],
    '12:5': [null, 16.47, null, null],
    '12:6': [null, 16.2, null, null],
    '12:7': [null, 15.58, null, null],
    '12:9': [14.25, 13.91, null, null],
    '12:13': [16.03, null, null, null],
    '12:15': [null, null, 18.09, null],
    '12:16': [null, null, 15.09, null],
    '12:17': [null, 11.97, 13.36, null],
    '12:18': [null, 16.7, 15.75, null],
    '12:19': [15.03, null, null, null],
    '13:19': [13.57, 15.46, 15.18, 13.34],
    '13:20': [null, null, null, 18.46],
    '13:21': [null, 13.84, null, null],
    '13:26': [17.17, 15.5, 17, 14.68],
    '13:28': [14.9, 12.89, 16.4, 14.62],
    '13:31': [null, null, 17.4, null],
    '13:32': [15.23, 16.02, 17.74, 14.79],
    '13:33': [15.57, 15.68, 16.57, 13.18],
    '13:34': [15.67, null, null, 14],
    '14:3': [null, 15.44, null, null],
    '14:6': [15.83, null, null, null],
    '14:8': [16.17, 15.33, 17.61, 15.51],
    '14:13': [null, null, null, 14.53],
    '14:14': [16.06, 15.77, 14.8, 14.25],
    '14:16': [15.62, 15.11, 14, 15.72],
    '14:20': [15.33, 15.66, 17.84, null],
    '14:21': [17.38, 14.95, 16.27, 14.62],
    '14:22': [15.89, 14.67, 16.39, 14.4],
    '14:23': [14.67, 14.06, 15.01, 13.79],
    '15:1': [null, 15.81, null, null],
    '15:5': [24.28, null, null, null],
    '15:12': [null, 14.92, 14.98, 16.22],
    '15:13': [16.4, 15.38, 18.44, 17.08],
    '15:14': [15.32, 15.55, 15.95, 14.69],
    '15:15': [20.17, 20.22, 21.41, 21.46],
    '15:16': [16.23, 14.64, 16.06, 15.21],
    '15:17': [17.38, null, null, null],
    '16:5': [null, null, 15.85, null],
    '16:7': [null, 15.3, null, null],
    '16:10': [null, null, 16.8, null],
    '16:11': [null, 16.57, 15.89, 15.15],
    '16:12': [17.48, 16.34, 15.99, 15.88],
    '16:13': [13.05, 15.2, 12.89, 13.39],
    '16:14': [15.95, 15.38, 15.89, 15.38],
    '16:15': [15.61, 14.59, 17.14, 16.4],
    '16:16': [16.46, 15.61, 15.32, 12.49],
    '16:17': [17.36, 14.36, 15.04, 14.97],
    '16:18': [15.04, 17.53, 14.98, 16.57],
    '16:19': [14.41, 15.31, 14.18, 16.12],
    '16:20': [18.27, 14.93, 17.19, 14.92],
    '16:21': [13.35, 16.31, 17.7, 16.07],
    '16:22': [16.7, 16.36, 16.64, 13.17],
    '17:1': [null, 17.36, null, null],
    '17:4': [15.34, null, null, null],
    '17:6': [14.74, null, null, null],
    '17:10': [14.29, 14.45, 15.07, 15.11],
    '17:19': [18.68, 15.74, 16.57, 13.5],
    '17:22': [15.84, 16.13, 13.96, 13.5],
    '17:24': [null, null, null, 14.33],
    '17:28': [null, null, 17.02, 12.57],
    '18:8': [15.26, 16.03, 16.1, 15.67],
    '18:13': [null, null, null, 15.81],
    '18:14': [null, null, 16.65, null],
    '18:16': [null, null, 14.53, null],
    '18:22': [null, null, 16.32, null],
    '18:38': [14.64, 15.7, 13.65, 15.17],
    '18:43': [17.99, 15.58, 15.98, 14.5],
    '18:53': [null, 15.7, null, null],
    '18:54': [16.49, 13.59, 15.76, 15.56],
    '18:60': [14.54, 14.71, 15.47, 14.94],
    '18:70': [null, 18.32, null, null],
    '18:75': [15.86, 14.19, 18.37, 14.67],
  };
  function setPaceConfig(cfg) {
    if (!cfg) return;
    if (typeof cfg.headerPauseBeats === 'number') paceConfig.headerPauseBeats = cfg.headerPauseBeats;
    if (typeof cfg.anustubhBeats === 'number') paceConfig.anustubhBeats = cfg.anustubhBeats;
    if (typeof cfg.otherAnustubhBeats === 'number') paceConfig.otherAnustubhBeats = cfg.otherAnustubhBeats;
    if (typeof cfg.tristubhBeats === 'number') paceConfig.tristubhBeats = cfg.tristubhBeats;
    if (typeof cfg.uvacaBeats === 'number') paceConfig.uvacaBeats = cfg.uvacaBeats;
    if (typeof cfg.mahatmyamBeats === 'number') paceConfig.mahatmyamBeats = cfg.mahatmyamBeats;
    if (cfg.pacingMode === 'A' || cfg.pacingMode === 'B' || cfg.pacingMode === 'C') paceConfig.pacingMode = cfg.pacingMode;
    else if (typeof cfg.perSyllableTiming === 'boolean') paceConfig.pacingMode = cfg.perSyllableTiming ? 'B' : 'A'; // legacy
    if (typeof cfg.headerWordGapMs === 'number') paceConfig.headerWordGapMs = cfg.headerWordGapMs;
    if (typeof cfg.lastSlokaPauseBeats === 'number') paceConfig.lastSlokaPauseBeats = cfg.lastSlokaPauseBeats;
    // Per-chapter anuṣṭubh line pause (chapters 1–18): chapter id -> mātrās. A
    // chapter without an entry uses paceConfig.anustubhBeats.
    if (cfg.sectionAnustubhBeats && typeof cfg.sectionAnustubhBeats === 'object') {
      var perCh = {};
      for (var pk in cfg.sectionAnustubhBeats) {
        if (Object.prototype.hasOwnProperty.call(cfg.sectionAnustubhBeats, pk) &&
            isGitaChapter(pk) && typeof cfg.sectionAnustubhBeats[pk] === 'number') perCh[pk] = cfg.sectionAnustubhBeats[pk];
      }
      paceConfig.sectionAnustubhBeats = perCh;
    }
  }

  // Sections whose title HEADER slide is a plain title (not chanted content): show the
  // romanized title as static text in BOTH display modes and move no pointer over it (#4).
  const STATIC_TITLE_SECTIONS = { gita_saram: true, gita_arati: true, purnam: true, kshama_prarthana: true,
    // Title-before-countdown sections (team 07-27): their 'th' title slides are
    // plain readable title cards, displayed for the chapter gap before the
    // countdown — not chanted content.
    // Gita Mahātmyam is NOT here (team 07-30): only its dedicated title card
    // (entry staticTitle flag) is static — "atha gītāmāhātmyam" is CHANTED as
    // asterisks after the countdown, followed by the slokas.
    datta_stavam: true, invocation_prayers: true };

  // Double-buffer: render next page into the hidden buffer, swap on advance
  const buffers = [
    document.getElementById('verse-container-a'),
    document.getElementById('verse-container-b')
  ];
  let activeBuffer = 0; // index into buffers[]
  let backBuffer = null; // { index, chapterNum, elements } or null

  /**
   * renderInto(target, pageData) — Render a page into a specific buffer element.
   * Returns the syllable elements array.
   */
  function renderInto(target, pageData) {
    target.textContent = '';
    // Colophon (closer) pages are center-aligned; all other pages left-aligned.
    target.classList.toggle('centered', !!pageData.isCloser);
    // Om tatsaditi slide in ENGLISH script: render at 70% so the namaskara
    // instruction card never overlaps the long transliterated lines (team
    // 09-02). All pacing versions; asterisk mode unaffected.
    target.classList.toggle('closer-zoom', !!pageData.isCloser && currentMode === 'english');
    const elements = [];

    for (const line of pageData.lines) {
      const lineDiv = document.createElement('div');
      lineDiv.className = 'verse-line' + (line.cont ? ' cont' : '');

      if (pageData.isHeader) {
        if (line.sty === 'fh') {
          lineDiv.style.color = 'var(--active, #FFD700)';
          lineDiv.style.fontSize = '3vw';
        } else if (line.sty === 'sh') {
          lineDiv.style.color = 'var(--fg, #fff)';
          lineDiv.style.fontSize = '2.5vw';
        }

        const hHasDevanagari = /[\u0900-\u097F]/.test(line.text);
        const hAnalyzeText = hHasDevanagari ? line.text : (line.iast || line.text);
        const hAnalyzer = hHasDevanagari ? prosody : iastProsody;
        const hTokens = hAnalyzer.analyzeLine(hAnalyzeText);
        const hLineStart = elements.length;

        // Gita Mahātmyam / Sāram / Ārati title headers: static title, no pointer (#4).
        // The CLOSING header ('uh', e.g. Mahātmyam's "|| iti śrī varāhapurāṇē ... ||")
        // is chanted, so it stays a normal animated header (asterisks + pointer).
        const staticTitle = (STATIC_TITLE_SECTIONS[dataLayer.getCurrentChapterId()] === true || line.staticTitle === true) && line.sty !== 'uh';
        if (currentMode !== 'asterisk' || staticTitle) {
          // English mode (or a static title): one span per header line with the text.
          // A static title also carries dataset.noPointer so the hand never moves over it,
          // and it shows the romanized text even in asterisk mode.
          const displayText = line.iast || line.text;
          const totalBeats = hTokens.reduce((sum, t) => sum + t.beats, 0);
          const span = document.createElement('span');
          span.className = 'syllable';
          span.dataset.index = elements.length;
          span.dataset.beats = Math.max(1, totalBeats);
          if (staticTitle) span.dataset.noPointer = '1';
          span.textContent = displayText;
          elements.push(span);
          lineDiv.appendChild(span);
        } else {
          // Asterisk mode: all animated. Word ends get a visible gap between
          // the asterisk groups and a small extra pause (headerWordGapMs) so
          // the words of a header read separately (#07-30).
          // Mode C: one ✱ per MĀTRĀ (a guru contributes two identical stars,
          // each worth 1 mātrā) — constant pointer motion. A/B: one ✱ per
          // syllable with the token's own beats (headers were never averaged).
          for (let ti = 0; ti < hTokens.length; ti++) {
            const token = hTokens[ti];
            if (token.isMarker) {
              const span = document.createElement('span');
              span.dataset.beats = token.beats;
              span.className = 'verse-marker';
              span.textContent = token.text;
              elements.push(span);
              lineDiv.appendChild(span);
              continue;
            }
            const starCount = paceConfig.pacingMode === 'C' ? Math.max(1, Math.round(token.beats)) : 1;
            for (let mi = 0; mi < starCount; mi++) {
              const span = document.createElement('span');
              span.dataset.beats = paceConfig.pacingMode === 'C' ? 1 : token.beats;
              const isLastOfToken = mi === starCount - 1;
              span.className = 'syllable' + (token.wordEnd && isLastOfToken ? ' word-end' : '');
              if (token.wordEnd && isLastOfToken && paceConfig.headerWordGapMs > 0) {
                span.dataset.extraMs = paceConfig.headerWordGapMs;
              }
              span.dataset.index = elements.length;
              span.textContent = '✱';
              elements.push(span);
              lineDiv.appendChild(span);
            }
          }
        }

        // Header lines get a configurable line-end pause (default 3 mātrās, #36.1).
        for (let i = elements.length - 1; i >= hLineStart; i--) {
          if (!elements[i].classList.contains('verse-marker')) {
            elements[i].dataset.lineEnd = '1';
            elements[i].dataset.lineEndPauseBeats = String(paceConfig.headerPauseBeats);
            break;
          }
        }

        target.appendChild(lineDiv);
        continue;
      }
      const lineStartIndex = elements.length;

      // Determine which prosody engine to use
      // If text is Devanagari (has Unicode 0900+ chars), use Devanagari prosody; otherwise IAST
      const hasDevanagari = /[\u0900-\u097F]/.test(line.text);
      const analyzeText = hasDevanagari ? line.text : (line.iast || line.text);
      const analyzer = hasDevanagari ? prosody : iastProsody;

      // Version C hybrid (team 09-02): verse ślokas render like version A —
      // even glide in asterisk mode, single-span sweep in English — everywhere
      // EXCEPT Gita Sāram/Ārati (kept as-is) and the om-tatsaditi closers
      // (mātrā stars). Section headers keep their C treatment above.
      const vSection = dataLayer.getCurrentChapterId();
      const effMode = (paceConfig.pacingMode === 'C' && !pageData.isCloser &&
        vSection !== 'gita_saram' && vSection !== 'gita_arati') ? 'A' : paceConfig.pacingMode;

      if (currentMode === 'english') {
        // English mode: show IAST text, exactly as the book — never modified.
        // Versions B and C: one span PER SYLLABLE, each with its own guru/laghu
        // weight — the pointer dwells on long syllables (C's constant-motion
        // idea lives in the asterisk display only; the text is untouched).
        // Version A: the original single span per line with the line's total.
        //
        // Each data entry = one pāda (display line). Long pādas are NOT split
        // into two display lines — fitLines() shrinks them to fit. This matches
        // the reference deck (each pāda on one line) and the web build
        // (index.html), and fixes the "Dhyana line mixups" (feedback #10–19)
        // that came from breaking a pāda at the wrong mid-pāda point.
        const displayText = line.iast || line.text;
        if (effMode !== 'A') {
          const eAnalyzer = /[\u0900-\u097F]/.test(displayText) ? prosody : iastProsody;
          const eTokens = eAnalyzer.analyzeLine(displayText);
          for (let ei = 0; ei < eTokens.length; ei++) {
            const token = eTokens[ei];
            const span = document.createElement('span');
            span.dataset.beats = token.beats;
            if (token.isMarker) {
              span.className = 'verse-marker';
              span.textContent = token.text;
            } else {
              // word-end: restores the inter-word space the tokenizer consumed
              span.className = 'syllable' + (token.wordEnd ? ' word-end' : '');
              span.dataset.index = elements.length;
              span.textContent = token.text;
            }
            elements.push(span);
            lineDiv.appendChild(span);
          }
        } else {
          const tokens = analyzer.analyzeLine(analyzeText);
          const totalBeats = tokens.reduce((sum, t) => sum + t.beats, 0);
          // Version A: the whole line is ONE swept span. A trailing sloka
          // NUMBER (||N||) is split into a separate non-animated tail span so
          // the pointer's sweep ends at the last chanted syllable and never
          // travels over the digits (team 09-02). Timing is unchanged: the
          // number's mātrās remain inside totalBeats on the swept span.
          // Mid-line dandas and non-numeric markers stay in the swept text.
          let sweepText = displayText;
          let tailText = null;
          const mTail = displayText.match(/^(.*?)\s*(\|\|\s*\d+\s*\|\|)\s*$/);
          if (mTail && mTail[1]) { sweepText = mTail[1]; tailText = mTail[2]; }
          const span = document.createElement('span');
          span.className = 'syllable';
          span.dataset.index = elements.length;
          span.dataset.beats = totalBeats;
          span.textContent = sweepText;
          elements.push(span);
          lineDiv.appendChild(span);
          if (tailText) {
            const tail = document.createElement('span');
            tail.className = 'line-number-tail';
            tail.textContent = tailText;
            lineDiv.appendChild(tail);
          }
        }
      } else {
        // Asterisk mode — see the pacing-version comment below. Markers (dandas)
        // keep their own beats for the line-end pause.
        const tokens = analyzer.analyzeLine(analyzeText);
        const sylToks = tokens.filter(t => !t.isMarker);
        const avgBeats = sylToks.length
          ? (sylToks.reduce((s, t) => s + t.beats, 0) / sylToks.length)
          : 1;

        // By pacing version (line totals identical in all):
        //   A — one ✱ per syllable at the line's AVERAGE beats (even glide)
        //   B — one ✱ per syllable at its OWN guru/laghu weight (dwell)
        //   C — one ✱ per MĀTRĀ, each worth exactly 1 (constant motion;
        //       a guru simply occupies two identical stars)
        for (let ti = 0; ti < tokens.length; ti++) {
          const token = tokens[ti];

          if (token.isMarker) {
            const span = document.createElement('span');
            span.dataset.beats = token.beats;
            span.className = 'verse-marker';
            span.textContent = token.text;
            elements.push(span);
            lineDiv.appendChild(span);
            continue;
          }

          const starCount = effMode === 'C' ? Math.max(1, Math.round(token.beats)) : 1;
          for (let mi = 0; mi < starCount; mi++) {
            const span = document.createElement('span');
            span.dataset.beats = effMode === 'C' ? 1
              : (effMode === 'B' ? token.beats : avgBeats);
            span.className = 'syllable';
            span.dataset.index = elements.length;
            span.textContent = '\u2731';
            elements.push(span);
            lineDiv.appendChild(span);
          }
        }
      }

      // Speaker labels ("arjuna uvāca -", "śrī bhagavānuvāca -", "sañjaya uvāca -")
      // pause 2 mātrās (one guru) at the line end before the verse begins.
      // Speaker labels end with a trailing dash — that distinguishes them from
      // verse lines that merely contain "uvāca" (e.g. "uvāca madhusūdanaḥ ||1||").
      var lblIast = line.iast || '', lblText = line.text || '';
      var isUvaca = (/uvāca/.test(lblIast) && /-\s*$/.test(lblIast)) ||
                    (/उवाच/.test(lblText) && /-\s*$/.test(lblText));
      for (let i = elements.length - 1; i >= lineStartIndex; i--) {
        if (!elements[i].classList.contains('verse-marker')) {
          elements[i].dataset.lineEnd = '1';
          if (isUvaca) {
            lineDiv.dataset.uvaca = '1';
            // Uvāca speaker-label line end: configurable pause (default 2 mātrās / one
            // guru, #26). Raise via operator settings (e.g. 4) to give it a triṣṭubh-
            // style break.
            elements[i].dataset.lineEndPauseBeats = String(paceConfig.uvacaBeats);
          } else if (typeof line.pauseBeats === 'number') {
            // Explicit per-line override (e.g. Samarpana repeated invocation, #36.3).
            elements[i].dataset.lineEndPauseBeats = String(line.pauseBeats);
          } else {
            // Meter-aware line-end pause (Issues #20/#21): triṣṭubh (default 3) vs
            // anuṣṭubh (chapters 1–18: the chapter's own setting if one is saved, else
            // the general setting, default 2.5; other sections 2).
            // Dhyana ('0') and Invocation Prayers use gentler
            // per-section overrides (1.5 / 2.5). Gita Mahātmyam is all triṣṭubh and
            // takes its own single pause (default 3).
            var lineEndBeats;
            var section = dataLayer.getCurrentChapterId();
            if (section === 'gita_mahatmyam') {
              lineEndBeats = paceConfig.mahatmyamBeats;
            } else {
              var ov = SECTION_PAUSE_OVERRIDES[section];
              var chA = paceConfig.sectionAnustubhBeats[String(section)];   // per-chapter setting, chapters 1–18
              var aB = ov ? ov.anustubhBeats
                          : (isGitaChapter(section) ? (typeof chA === 'number' ? chA : paceConfig.anustubhBeats)
                                                    : paceConfig.otherAnustubhBeats);
              var tB = ov ? ov.tristubhBeats : paceConfig.tristubhBeats;
              lineEndBeats = (pageData.meter === 'tristubh' ? tB : aB);
            }
            elements[i].dataset.lineEndPauseBeats = String(lineEndBeats);
          }
          break;
        }
      }

      target.appendChild(lineDiv);
    }

    // Pause-After-Last-Sloka (team 09-02): on the last sloka page of a Gita
    // chapter, the FINAL line's end pause uses the configurable value instead
    // of the meter default, giving breathing room before "om tatsaditi".
    if (pageData.lastSlokaOfChapter) {
      for (let li = elements.length - 1; li >= 0; li--) {
        if (elements[li].dataset.lineEnd) {
          elements[li].dataset.lineEndPauseBeats = String(paceConfig.lastSlokaPauseBeats);
          break;
        }
      }
    }

    // Pacer pāda times (practice session 12-13): rescale the glide of each listed
    // pāda to the chanters' line time (PACER_PADA_TIMES value minus the reference
    // pause). The line-end pause is left exactly as the Settings made it.
    var pacerTimes = PACER_PADA_TIMES[dataLayer.getCurrentChapterId() + ':' + pageData.shlokaNum];
    if (pacerTimes && !pageData.isCloser) {
      var padaGroups = [];
      for (let i = 0; i < elements.length; i++) {
        if (elements[i].classList.contains('verse-marker')) continue;
        var pDiv = elements[i].parentElement;
        if (!padaGroups.length || padaGroups[padaGroups.length - 1].div !== pDiv) padaGroups.push({ div: pDiv, els: [] });
        padaGroups[padaGroups.length - 1].els.push(elements[i]);
      }
      var padaNo = 0;
      padaGroups.forEach(function (g) {
        if (g.div.dataset.uvaca) return;               // speaker labels are never changed
        var total = pacerTimes[padaNo++];
        if (!(total > 0)) return;                      // null: pāda not measured
        var glide = 0;
        g.els.forEach(function (el) { glide += parseFloat(el.dataset.beats) || 0; });
        var refPause = pageData.meter === 'tristubh' ? PACER_REF_PAUSE.tristubh : PACER_REF_PAUSE.anustubh;
        var f = glide > 0 ? (total - refPause) / glide : 0;
        if (!(f > 0.5 && f < 2)) return;               // ignore a value that would distort the line
        g.els.forEach(function (el) { el.dataset.beats = String((parseFloat(el.dataset.beats) || 0) * f); });
      });
    }

    // Stamp a mode-independent line number on every element (#8): element indices
    // differ between display modes (asterisk = one span per syllable, english = one
    // span per line), so the pointer position is mapped across a mode switch by
    // (line, fraction-within-line) instead of by raw index. Elements of a line are
    // contiguous, so group by parent lineDiv.
    var lineDivs = [];
    for (let i = 0; i < elements.length; i++) {
      var lp = elements[i].parentElement;
      var ln = lineDivs.indexOf(lp);
      if (ln === -1) { lineDivs.push(lp); ln = lineDivs.length - 1; }
      elements[i].dataset.lineNum = String(ln);
    }

    return elements;
  }

  /**
   * fitLines(target) — Shrink any verse line too wide for the display so it
   * fits on a single display line (feedback #8, #9, #19).
   *
   * Overflow test: .verse-line has `white-space: normal` + `max-width`, so a
   * long line wraps to a second display line instead of overflowing — and
   * because both .verse-line and the verse container are shrink-to-fit flex
   * items, `scrollWidth > clientWidth` on the line itself never fires (they
   * grow together). The real wrap constraint is the #display parent's
   * content-box width. So: temporarily force `nowrap` (scrollWidth then
   * reports the full single-line text width) and compare it against the
   * parent's content width. Font size is reduced until the text fits (floor
   * MIN_FONT_PX), then wrapping is restored (graceful fallback if the floor
   * is hit).
   *
   * Runs synchronously at the end of the render path, BEFORE the animator
   * reads syllable positions via getBoundingClientRect.
   * Lines are recreated from scratch on every render, so no font-size reset
   * is needed (resetting would clobber the inline vw sizes on header lines).
   * Fitted sizes are recomputed on the next render; window resize is not
   * observed. Inside a hidden container all widths measure 0 — a no-op.
   */
  const MIN_FONT_PX = 18; // legibility floor for hall projection
  function fitLines(target) {
    const parent = target.parentElement;
    if (!parent) return;
    const parentStyle = getComputedStyle(parent);
    const avail = parent.clientWidth - parseFloat(parentStyle.paddingLeft) - parseFloat(parentStyle.paddingRight);
    if (!(avail > 0)) return; // hidden container — nothing to measure
    const lines = target.querySelectorAll('.verse-line');
    for (let i = 0; i < lines.length; i++) {
      const el = lines[i];
      el.style.whiteSpace = 'nowrap';
      // "- 1" guards against scrollWidth's integer rounding hiding a
      // sub-pixel overflow that would still wrap the last word
      if (el.scrollWidth > avail - 1) {
        // Multiplicative first estimate — converges in ~2 passes even from
        // large vw-based header sizes (no fixed iteration cap needed)
        let size = parseFloat(getComputedStyle(el).fontSize);
        size = Math.max(MIN_FONT_PX, Math.floor(size * (avail - 1) / el.scrollWidth));
        el.style.fontSize = size + 'px';
        // Step down 1px for any residual overflow (letter-spacing etc. do
        // not scale perfectly linearly); terminates at the floor
        while (el.scrollWidth > avail - 1 && size > MIN_FONT_PX) {
          size -= 1;
          el.style.fontSize = size + 'px';
        }
      }
      el.style.whiteSpace = '';
    }
  }

  /** Render page into the active (visible) buffer. */
  function renderPage(pageData) {
    currentPageData = pageData;
    syllableElements = renderInto(buffers[activeBuffer], pageData);
    backBuffer = null;
    fitLines(buffers[activeBuffer]);
  }

  /** Pre-render the next page into the hidden buffer. */
  function prefetchPage(pageIndex, chapterNum) {
    const pageData = dataLayer.getPage(pageIndex);
    if (!pageData) { backBuffer = null; return; }
    const hiddenIdx = 1 - activeBuffer;
    const elements = renderInto(buffers[hiddenIdx], pageData);
    backBuffer = { index: pageIndex, chapterNum: chapterNum, elements: elements, pageData: pageData };
  }

  /** Swap hidden buffer to visible. Returns true if the prefetched page matched. */
  function swapPrefetched(pageIndex, chapterNum) {
    if (!backBuffer) return false;
    if (backBuffer.index !== pageIndex || backBuffer.chapterNum !== chapterNum) return false;

    // Hide current, show prefetched — no DOM rebuild
    buffers[activeBuffer].style.display = 'none';
    activeBuffer = 1 - activeBuffer;
    buffers[activeBuffer].style.display = '';

    currentPageData = backBuffer.pageData;
    syllableElements = backBuffer.elements;
    backBuffer = null;
    // Prefetch rendered into a hidden buffer (widths measured 0 there) —
    // fit now that the buffer is visible, before the animator reads positions
    fitLines(buffers[activeBuffer]);
    return true;
  }

  /** Invalidate back buffer (e.g. on chapter change or mode switch). */
  function invalidatePrefetch() {
    backBuffer = null;
    buffers[1 - activeBuffer].textContent = '';
  }

  function setMode(mode) {
    currentMode = mode;

    // Update button states
    const buttons = document.querySelectorAll('.mode-btn');
    buttons.forEach(function(btn) {
      if (btn.dataset.mode === mode) {
        btn.classList.add('selected');
      } else {
        btn.classList.remove('selected');
      }
    });

    // Re-render if we have page data
    invalidatePrefetch();
    if (currentPageData) {
      renderPage(currentPageData);
    }
  }

  function getSyllableElements() {
    return syllableElements;
  }

  // Cross-mode pointer mapping (#8). Element indices differ between display modes
  // (asterisk = one span per syllable, english = one span per line), so a position is
  // carried across a re-render as a mode-independent FRACTION of its line:
  //   getLinePosition(index, progress) → { line, fine } where fine ∈ [0,1) is
  //     (elements consumed within the line + progress through the current element)
  //     ÷ (elements in the line). `progress` is animator.getState().progress.
  //   mapLinePosition(pos) → { index, progress } — the element in the NEW render at
  //     that fraction, plus the residual progress within it. Round trips are exact:
  //     asterisk syl 5 of 8 → english (fine .5) → back → asterisk syl 5.
  function getLinePosition(index, progress) {
    if (index < 0 || index >= syllableElements.length) return null;
    var ln = parseInt(syllableElements[index].dataset.lineNum, 10) || 0;
    var first = -1, count = 0;
    for (var i = 0; i < syllableElements.length; i++) {
      if ((parseInt(syllableElements[i].dataset.lineNum, 10) || 0) === ln) {
        if (first === -1) first = i;
        count++;
      }
    }
    var p = (progress > 0 && progress < 1) ? progress : 0;
    return { line: ln, fine: ((index - first) + p) / count };
  }
  function mapLinePosition(pos) {
    if (!pos || !syllableElements.length) return { index: -1, progress: 0 };
    var first = -1, count = 0;
    for (var i = 0; i < syllableElements.length; i++) {
      if ((parseInt(syllableElements[i].dataset.lineNum, 10) || 0) === pos.line) {
        if (first === -1) first = i;
        count++;
      }
    }
    if (first === -1) return { index: syllableElements.length - 1, progress: 0 }; // line missing — clamp
    var scaled = Math.max(0, Math.min(count - 1e-9, (pos.fine || 0) * count));
    var off = Math.floor(scaled);
    var idx = first + off;
    // Never land on a danda marker — settle on the preceding syllable of the line.
    while (idx > first && syllableElements[idx].classList.contains('verse-marker')) idx--;
    return { index: idx, progress: idx === first + off ? scaled - off : 0 };
  }

  // Display-only title page: static text, no pointer, skipped when positioning
  // the recitation start. True for pages of STATIC_TITLE_SECTIONS and for
  // pages whose line carries the per-entry staticTitle flag; a closing 'uh'
  // header is never a static title.
  function isStaticTitlePage(pageData) {
    if (!pageData || !pageData.isHeader) return false;
    var line = pageData.lines[0];
    if (!line || line.sty === 'uh') return false;
    return line.staticTitle === true || STATIC_TITLE_SECTIONS[dataLayer.getCurrentChapterId()] === true;
  }

  return {
    renderPage: renderPage,
    prefetchPage: prefetchPage,
    swapPrefetched: swapPrefetched,
    invalidatePrefetch: invalidatePrefetch,
    setMode: setMode,
    setPaceConfig: setPaceConfig,
    isStaticTitlePage: isStaticTitlePage,
    getSyllableElements: getSyllableElements,
    getLinePosition: getLinePosition,
    mapLinePosition: mapLinePosition,
    getMode: function() { return currentMode; }
  };
})();

// ============================================================
// Task 5: Animation Engine
// ============================================================
const animator = (function() {
  'use strict';

  let isPlaying = false;
  let currentIndex = -1;
  let timeoutId = null;
  let bpm = 380; // internal beats; displayed as whole notes (bpm/4), default 95
  // Progress through the current element, for cross-mode position mapping (#8):
  // stamped when an element activates; frozen on pause; carried in via restore().
  let elementStartedAt = 0;   // Date.now() when the current element became active
  let elementDurationMs = 0;  // that element's scheduled speech duration
  let frozenProgress = 0;     // progress captured at pause / injected by restore()
  // Fallback default when a line-end element carries no dataset.lineEndPauseBeats.
  // Line-end pauses are now data-driven (per-line dataset.lineEndPauseBeats set by
  // the renderer from chapter/meter), so this is only a safety net.
  const LINE_END_PAUSE_BEATS = 3;

  // Operator Settings panel hook — line-end pause is now data-driven, so this is
  // an inert stub kept for call-site compatibility.
  function setChantConfig(cfg) {}
  let onSyllableChange = null; // callback: function(index, state) where state is 'active' or 'done'
  let onAutoAdvance = null; // callback: called when animation reaches end of page
  // Hold slide (team 12-20): when the group lags, the operator arms a hold. The
  // pointer finishes the slide and rests on its last syllable; the slide end
  // (auto-advance) runs only when the operator releases the hold with ▶.
  let holdAtEnd = false;   // armed: the next slide end waits
  let holding = false;     // the slide ended while armed; waiting for releaseHold()
  let onHoldChange = null; // callback: armed/holding changed (operator buttons)

  const pointer = document.getElementById('pointer');
  const btnPlay = document.getElementById('btn-play');
  const btnPause = document.getElementById('btn-pause');

  function getBeatMs() {
    return 60000 / bpm;
  }

  function setBpm(newBpm) {
    bpm = Math.max(40, Math.min(600, newBpm));
  }

  function play() {
    // Play while held at a slide end continues exactly as ▶ does.
    if (holding) { releaseHold(); return; }
    isPlaying = true;
    if (btnPlay) btnPlay.disabled = true;
    if (btnPause) btnPause.disabled = false;
    advance();
  }

  function currentProgress() {
    if (currentIndex < 0) return 0;
    // Paused: report the carried/frozen progress even if nothing has played yet
    // this session (elementDurationMs is only stamped by advance()).
    if (!isPlaying) return frozenProgress;
    if (!elementDurationMs) return 0;
    return Math.max(0, Math.min(1, (Date.now() - elementStartedAt) / elementDurationMs));
  }

  function pause() {
    frozenProgress = currentProgress();
    isPlaying = false;
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
    if (btnPlay) btnPlay.disabled = false;
    if (btnPause) btnPause.disabled = true;
  }

  function reset() {
    pause();
    const elems = renderer.getSyllableElements();
    for (let i = 0; i < elems.length; i++) {
      elems[i].classList.remove('active');
      elems[i].classList.remove('done');
    }
    currentIndex = -1;
    elementStartedAt = 0;
    elementDurationMs = 0;
    frozenProgress = 0;
    hidePointer();
    // A hold belongs to the slide it was set on: any page change or reset clears it.
    if (holdAtEnd || holding) {
      holdAtEnd = false;
      holding = false;
      if (onHoldChange) onHoldChange();
    }
  }

  // Hold slide controls (see holdAtEnd above).
  function setHoldAtEnd(on) {
    holdAtEnd = !!on;
    if (onHoldChange) onHoldChange();
  }

  // Release a held slide end: run exactly what the slide end would have run
  // (hide the pointer, then auto-advance). Returns false when nothing is held.
  function releaseHold() {
    if (!holding) return false;
    holding = false;
    if (onHoldChange) onHoldChange();
    hidePointer();
    if (onAutoAdvance) {
      timeoutId = setTimeout(function() {
        onAutoAdvance();
      }, 0);
    }
    return true;
  }

  function advance() {
    if (!isPlaying) return;

    const elems = renderer.getSyllableElements();

    // Mark previous element as done
    if (currentIndex >= 0 && currentIndex < elems.length) {
      elems[currentIndex].classList.remove('active');
      elems[currentIndex].classList.add('done');
      if (onSyllableChange) onSyllableChange(currentIndex, 'done');
    }

    currentIndex++;

    // Past end — auto-advance to next page if available, otherwise stop
    if (currentIndex >= elems.length) {
      isPlaying = false;
      if (btnPlay) btnPlay.disabled = false;
      if (btnPause) btnPause.disabled = true;
      if (holdAtEnd) {
        // Hold slide: the pointer stays on the last syllable; nothing advances
        // until releaseHold().
        holdAtEnd = false;
        holding = true;
        if (onHoldChange) onHoldChange();
        return;
      }
      hidePointer();
      // Auto-advance to next page — notify via callback
      if (onAutoAdvance) {
        timeoutId = setTimeout(function() {
          onAutoAdvance();
        }, 0);
      }
      return;
    }

    // Skip verse markers (danda / double danda) — they are not pronounced
    // but add a natural pause between lines
    const el = elems[currentIndex];
    if (el.classList.contains('verse-marker')) {
      el.classList.add('done');
      currentIndex++;
      // No extra pause — the preceding syllable's line-end pause covers it
      return advance();
    }

    // Activate current element
    el.classList.add('active');
    if (onSyllableChange) onSyllableChange(currentIndex, 'active');

    // Per-element duration from its beat value. In asterisk mode each syllable
    // carries the line's AVERAGE beats (set at render time), so the hand glides
    // EVENLY across all asterisks while the line's total time (the set tempo) is
    // preserved. In English mode the single line-span carries the line's total
    // beats. parseFloat because averaged beats can be fractional.
    const beats = parseFloat(el.dataset.beats) || 1;
    // extraMs: fixed word-gap pause on chanted header word ends (#07-30)
    const durationMs = beats * getBeatMs() + (parseFloat(el.dataset.extraMs) || 0);
    elementStartedAt = Date.now();
    elementDurationMs = durationMs;
    frozenProgress = 0;

    // Find the next non-marker syllable
    var nextIdx = currentIndex + 1;
    while (nextIdx < elems.length && elems[nextIdx].classList.contains('verse-marker')) {
      nextIdx++;
    }

    if (el.dataset.splitEnd) {
      // splitEnd: advance to the next line with no inter-line pause — used by
      // multi-line headers (verse pādas are no longer split).
      positionPointerInstant(el);
      requestAnimationFrame(function() {
        var r = el.getBoundingClientRect();
        pointer.style.transition = 'left ' + (durationMs / 1000) + 's linear';
        pointer.style.left = (r.right - 18) + 'px';
      });
      timeoutId = setTimeout(function() {
        el.classList.remove('active');
        el.classList.add('done');
        if (onSyllableChange) onSyllableChange(currentIndex, 'done');
        currentIndex = nextIdx - 1;
        if (nextIdx < elems.length) {
          positionPointerInstant(elems[nextIdx]);
        }
        // No extra pause — immediately continue into the second half of the pada
        advance();
      }, durationMs);
    } else if (el.dataset.lineEnd) {
      // Line end (between padas): rest the pointer ON the last asterisk (where the
      // previous glide left it) — do NOT sweep past it to the line's right edge.
      // Then honour marker beats and the line-end pause.
      positionPointerInstant(el);
      timeoutId = setTimeout(function() {
        el.classList.remove('active');
        el.classList.add('done');
        if (onSyllableChange) onSyllableChange(currentIndex, 'done');
        // Mark skipped dandas as done and collect their beats (| = 2 beats, || = 4 beats)
        var markerBeats = 0;
        for (var i = currentIndex + 1; i < nextIdx; i++) {
          markerBeats += (parseInt(elems[i].dataset.beats, 10) || 0);
          elems[i].classList.add('done');
          if (onSyllableChange) onSyllableChange(i, 'done');
        }
        currentIndex = nextIdx - 1;
        if (nextIdx < elems.length) {
          positionPointerInstant(elems[nextIdx]);
        }
        // Line-end pause is data-driven: each line-end element carries
        // dataset.lineEndPauseBeats (3 for headers/anuṣṭubh/Dhyana, 4 for triṣṭubh).
        var lp = parseFloat(el.dataset.lineEndPauseBeats);
        var pauseMs = (lp > 0 ? lp : LINE_END_PAUSE_BEATS) * getBeatMs();
        timeoutId = setTimeout(advance, pauseMs);
      }, durationMs);
    } else if (nextIdx < elems.length) {
      // Glide pointer from current toward next syllable over the duration
      positionPointerInstant(el);
      requestAnimationFrame(function() {
        positionPointer(elems[nextIdx], durationMs);
      });
      timeoutId = setTimeout(advance, durationMs);
    } else {
      // Last syllable on the page
      positionPointerInstant(el);
      timeoutId = setTimeout(advance, durationMs);
    }
  }

  function positionPointer(el, transitionMs) {
    // Static-title header spans (#4) carry noPointer — never show the hand on them.
    if (el && el.dataset && el.dataset.noPointer) { hidePointer(); return; }
    const rect = el.getBoundingClientRect();
    if (transitionMs !== undefined) {
      pointer.style.transition = 'left ' + (transitionMs / 1000) + 's linear, top 0.15s ease-out';
    }
    pointer.style.display = 'block';
    pointer.style.left = (rect.left + rect.width / 2 - 18) + 'px';
    pointer.style.top = (rect.top - 40) + 'px';
  }

  function positionPointerInstant(el) {
    if (el && el.dataset && el.dataset.noPointer) { hidePointer(); return; }
    pointer.style.transition = 'none';
    const rect = el.getBoundingClientRect();
    pointer.style.display = 'block';
    pointer.style.left = (rect.left + rect.width / 2 - 18) + 'px';
    pointer.style.top = (rect.top - 40) + 'px';
    // Force reflow so 'none' takes effect before we re-enable transitions
    pointer.offsetWidth;
  }

  function hidePointer() {
    pointer.style.display = 'none';
  }

  function getState() {
    return { isPlaying: isPlaying, currentIndex: currentIndex, bpm: bpm, progress: currentProgress() };
  }

  function restore(state) {
    // Stop any running animation
    if (timeoutId) clearTimeout(timeoutId);
    isPlaying = false;

    const elems = renderer.getSyllableElements();
    currentIndex = Math.min(state.currentIndex, elems.length - 1);

    // Re-apply active/done classes to match previous state
    for (let i = 0; i < elems.length; i++) {
      if (i < currentIndex) {
        elems[i].classList.add('done');
      } else if (i === currentIndex && currentIndex >= 0) {
        elems[i].classList.add('active');
        positionPointerInstant(elems[i]);
      }
    }

    // Carry the caller's sub-element progress (#8) so a later getState()/toggle
    // still knows the within-line position while paused.
    frozenProgress = (state.progress > 0 && state.progress < 1) ? state.progress : 0;

    // Visual: place the hand at the carried fractional position WITHIN the element —
    // an english line spans a whole pāda, so leaving the hand at its left edge/center
    // reads as a reset to the pāda start (#8).
    var carriedP = frozenProgress;
    if (currentIndex >= 0 && carriedP > 0) {
      var curEl = elems[currentIndex];
      if (curEl && !(curEl.dataset && curEl.dataset.noPointer)) {
        var cRect = curEl.getBoundingClientRect();
        pointer.style.transition = 'none';
        pointer.style.display = 'block';
        pointer.style.left = (cRect.left + carriedP * cRect.width - 18) + 'px';
        pointer.style.top = (cRect.top - 40) + 'px';
        pointer.offsetWidth;
      }
    }

    // Resume playing if it was playing
    if (state.isPlaying && currentIndex >= 0) {
      isPlaying = true;
      if (btnPlay) btnPlay.disabled = true;
      if (btnPause) btnPause.disabled = false;
      var beats = parseFloat(elems[currentIndex].dataset.beats) || 1;
      var lp = parseFloat(elems[currentIndex].dataset.lineEndPauseBeats);
      var lineEndPause = elems[currentIndex].dataset.lineEnd ? (lp > 0 ? lp : LINE_END_PAUSE_BEATS) : 0;
      var totalMs = (beats + lineEndPause) * getBeatMs();
      // Resume from the carried progress instead of restarting the element: the
      // element's remaining time (and thus the group's pace) is preserved.
      var resumeFrom = frozenProgress;
      elementStartedAt = Date.now() - resumeFrom * (beats * getBeatMs());
      elementDurationMs = beats * getBeatMs();
      frozenProgress = 0;
      timeoutId = setTimeout(advance, Math.max(50, totalMs * (1 - resumeFrom)));
      // Recreate the forward sweep/glide for the REMAINDER of the element, from the
      // carried position (advance() only creates it at element activation).
      var runEl = elems[currentIndex];
      if (runEl && !(runEl.dataset && runEl.dataset.noPointer)) {
        var speakMs = Math.max(50, beats * getBeatMs() * (1 - resumeFrom));
        var rRect = runEl.getBoundingClientRect();
        var resumeIdx = currentIndex;
        requestAnimationFrame(function() {
          if (renderer.getMode() === 'english') {
            pointer.style.transition = 'left ' + (speakMs / 1000) + 's linear';
            pointer.style.left = (rRect.right - 18) + 'px';
          } else {
            var nIdx = resumeIdx + 1;
            while (nIdx < elems.length && elems[nIdx].classList.contains('verse-marker')) nIdx++;
            if (nIdx < elems.length) {
              var nRect = elems[nIdx].getBoundingClientRect();
              if (Math.abs(nRect.top - rRect.top) < 15) positionPointer(elems[nIdx], speakMs);
            }
          }
        });
      }
    } else if (currentIndex < 0) {
      hidePointer();
    }
  }

  return {
    play: play,
    pause: pause,
    reset: reset,
    setBpm: setBpm,
    getState: getState,
    restore: restore,
    getBeatMs: getBeatMs,
    setChantConfig: setChantConfig,
    setOnSyllableChange: function(cb) { onSyllableChange = cb; },
    setOnAutoAdvance: function(cb) { onAutoAdvance = cb; },
    setHoldAtEnd: setHoldAtEnd,
    releaseHold: releaseHold,
    getHold: function() { return { armed: holdAtEnd, holding: holding }; },
    setOnHoldChange: function(cb) { onHoldChange = cb; }
  };
})();
