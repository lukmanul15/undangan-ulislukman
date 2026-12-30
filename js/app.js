(() => {
  'use strict';

  const D = window.DATA;
  const $ = selector => document.querySelector(selector);
  const story = $('#kisah');
  const stage = $('#panggung');
  const status = $('#status');
  const introVideo = $('#awan-intro');
  const scrapbookScene = $('#scene-scrapbook');
  const scrapbookVideo = $('#video-scrapbook');
  const closingScene = $('#scene-penutup');
  const closingVideo = $('#video-penutup');
  const closingText = $('#penutup-teks');
  let scrapbookActive = false;
  let scrapbookEnded = false;
  let closingActive = false;
  let closingEnded = false;
  const prefersLessMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let textFontReady = false;
  let frame = 0;

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  scrollTo(0, 0);
  $('#teks-tanggal').textContent = D.tanggal;
  document.title = `Save the Date — ${D.wanita.panggilan} & ${D.pria.panggilan}`;

  function writeName(target, lines) {
    const letters = [];
    const lineTexts = Array.isArray(lines) ? lines : [lines];
    const characters = lineTexts.flatMap((text, lineIndex) => Array.from(text, character => ({ character, lineIndex })));
    const order = characters.map((entry, index) => entry.character === ' ' ? -1 : index).filter(index => index >= 0);
    for (let i = order.length - 1; i > 0; i--) {
      const randomIndex = Math.floor(Math.random() * (i + 1));
      [order[i], order[randomIndex]] = [order[randomIndex], order[i]];
    }
    const revealOrder = new Array(characters.length).fill(-1);
    order.forEach((index, revealIndex) => {
      revealOrder[index] = revealIndex;
    });
    target.dataset.jumlahHuruf = String(order.length);
    const lineElements = lineTexts.map(lineText => {
      const line = document.createElement('span');
      line.className = lineText === '&' ? 'nama-baris nama-penghubung' : 'nama-baris';
      target.append(line);
      return line;
    });

    characters.forEach(({ character, lineIndex }, index) => {
      const letter = document.createElement('span');
      letter.className = character === ' ' ? 'huruf spasi' : 'huruf';
      letter.textContent = character;
      letter.style.setProperty('--urutan', revealOrder[index]);
      lineElements[lineIndex].append(letter);
      letters.push(letter);
    });
    return letters;
  }

  const namaPasangan = writeName($('#nama-utama'), ['ULIS', '&', 'LUKMAN']);
  const verseText = 'Allah menciptakan pasangan untuk manusia dari jenisnya sendiri agar merasa tenteram, lalu menumbuhkan rasa cinta dan kasih sayang di antara mereka sebagai tanda kebesaran-Nya bagi orang yang berpikir.';

  function writeVerse(target, text) {
    const words = [];
    const fragment = document.createDocumentFragment();
    text.split(' ').forEach((word, index) => {
      if (index) fragment.append(document.createTextNode(' '));
      const span = document.createElement('span');
      span.className = 'ayat-kata';
      span.textContent = word;
      fragment.append(span);
      words.push(span);
    });
    target.append(fragment);
    return words;
  }

  const verseWords = writeVerse($('#ayat-isi'), verseText);

  function addButterflies() {
    const routes = [
      { x: '13%', y: '42%', x1: '24px', y1: '-36px', x2: '48px', y2: '-12px', x3: '22px', y3: '-62px', lama: '8.5s', tunda: '-1.2s' },
      { x: '78%', y: '38%', x1: '-28px', y1: '-30px', x2: '-52px', y2: '8px', x3: '-22px', y3: '-54px', lama: '10s', tunda: '-4s' },
      { x: '24%', y: '68%', x1: '34px', y1: '-22px', x2: '12px', y2: '-52px', x3: '48px', y3: '-38px', lama: '9.2s', tunda: '-6.1s' },
      { x: '68%', y: '61%', x1: '-24px', y1: '-42px', x2: '-46px', y2: '-18px', x3: '-16px', y3: '-68px', lama: '11s', tunda: '-2.8s' },
      { x: '44%', y: '34%', x1: '28px', y1: '-24px', x2: '-22px', y2: '-54px', x3: '42px', y3: '-46px', lama: '9.8s', tunda: '-5s' }
    ];
    const fragment = document.createDocumentFragment();
    routes.forEach(route => {
      const butterfly = document.createElement('span');
      butterfly.className = 'kupu-terbang';
      butterfly.style.left = route.x;
      butterfly.style.top = route.y;
      butterfly.style.setProperty('--x1', route.x1);
      butterfly.style.setProperty('--y1', route.y1);
      butterfly.style.setProperty('--x2', route.x2);
      butterfly.style.setProperty('--y2', route.y2);
      butterfly.style.setProperty('--x3', route.x3);
      butterfly.style.setProperty('--y3', route.y3);
      butterfly.style.setProperty('--lama', route.lama);
      butterfly.style.setProperty('--tunda', route.tunda);
      butterfly.append(document.createElement('i'));
      fragment.append(butterfly);
    });
    $('#kupu-terbang').append(fragment);
  }
  addButterflies();

  function addDust() {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 38; i++) {
      const dust = document.createElement('i');
      dust.className = 'debu';
      dust.style.left = `${Math.random() * 100}%`;
      dust.style.top = `${Math.random() * 100}%`;
      dust.style.setProperty('--ukuran', `${1 + Math.random() * 3}px`);
      dust.style.setProperty('--terang', `${0.35 + Math.random() * 0.6}`);
      dust.style.setProperty('--lama', `${1.2 + Math.random() * 2.4}s`);
      dust.style.setProperty('--tunda', `${-Math.random() * 3}s`);
      dust.style.setProperty('--geser', `${-24 + Math.random() * 48}px`);
      fragment.append(dust);
    }
    $('#partikel').append(fragment);
  }
  addDust();

  function addVerseParticles() {
    const fragment = document.createDocumentFragment();
    for (let i = 0; i < 8; i++) {
      const heart = document.createElement('i');
      heart.className = 'ayat-hati';
      heart.textContent = '♥';
      heart.style.left = `${Math.random() * 100}%`;
      heart.style.setProperty('--posisi', `${15 + Math.random() * 70}%`);
      heart.style.setProperty('--ukuran', `${9 + Math.random() * 7}px`);
      heart.style.setProperty('--durasi', `${8 + Math.random() * 5}s`);
      heart.style.setProperty('--tunda', `${-Math.random() * 12}s`);
      heart.style.setProperty('--geser', `${-24 + Math.random() * 48}px`);
      fragment.append(heart);
    }
    for (let i = 0; i < 22; i++) {
      const particle = document.createElement('i');
      particle.className = 'ayat-partikel-emas';
      particle.style.left = `${Math.random() * 100}%`;
      particle.style.setProperty('--posisi', `${15 + Math.random() * 70}%`);
      particle.style.setProperty('--ukuran', `${1 + Math.random() * 3}px`);
      particle.style.setProperty('--durasi', `${7 + Math.random() * 7}s`);
      particle.style.setProperty('--tunda', `${-Math.random() * 14}s`);
      particle.style.setProperty('--geser', `${-18 + Math.random() * 36}px`);
      fragment.append(particle);
    }
    $('#ayat-partikel').append(fragment);
  }
  addVerseParticles();

  function waitForImage(image) {
    if (image.complete) {
      return image.naturalWidth > 0
        ? Promise.resolve()
        : Promise.reject(new Error(`Gambar tidak dapat dimuat: ${image.src}`));
    }
    return new Promise((resolve, reject) => {
      image.addEventListener('load', resolve, { once: true });
      image.addEventListener('error', () => reject(new Error(`Gambar tidak dapat dimuat: ${image.src}`)), { once: true });
    });
  }

  function waitForVideo(video) {
    if (video.readyState >= 2) return Promise.resolve();
    if (video.error) return Promise.reject(new Error('Video pembuka gagal dimuat.'));
    return new Promise((resolve, reject) => {
      video.addEventListener('loadeddata', resolve, { once: true });
      video.addEventListener('error', () => reject(new Error('Video pembuka gagal dimuat.')), { once: true });
    });
  }

  function clamp(value) {
    return Math.max(0, Math.min(1, value));
  }

  function easeInOut(value) {
    const progress = clamp(value);
    return progress * progress * (3 - 2 * progress);
  }

  function boundedCameraShift(layer, requestedRatio, viewportWidth) {
    const availableWidth = Math.max(0, layer.offsetWidth - viewportWidth);
    return Math.min(viewportWidth * requestedRatio, availableWidth);
  }

  function updateWord(letters, element, progress) {
    element.style.opacity = String(progress);
    if (!prefersLessMotion) {
      element.style.transform = `translate3d(0,${(1 - progress) * 8}px,0)`;
    }

    const letterCount = Math.max(1, Number(element.dataset.jumlahHuruf));
    letters.forEach(letter => {
      const order = Number(letter.style.getPropertyValue('--urutan'));
      const interval = 0.88 / letterCount;
      const reveal = prefersLessMotion || order < 0
        ? progress
        : clamp((progress - order * interval) / interval);
      letter.style.opacity = String(reveal);
      if (!prefersLessMotion) {
        letter.style.filter = `blur(${(1 - reveal) * 9}px)`;
        letter.style.transform = `translateY(${(1 - reveal) * 16}px)`;
      }
    });
  }

  function updateVerseWords(words, progress) {
    words.forEach((word, index) => {
      const reveal = prefersLessMotion
        ? progress
        : easeInOut(clamp(progress * words.length - index));
      word.style.opacity = String(reveal);
      if (!prefersLessMotion) {
        word.style.filter = `blur(${(1 - reveal) * 8}px)`;
        word.style.transform = `translateY(${(1 - reveal) * 7}px)`;
      }
    });
  }

  function renderScroll() {
    frame = 0;
    const distance = Math.max(1, story.offsetHeight - innerHeight);
    const progress = clamp(scrollY / distance);
    const introProgress = clamp(progress / 0.092);
    const verseProgress = clamp((progress - 0.092) / 0.092);
    const entryProgress = clamp((progress - 0.184) / 0.092);
    const brideProgress = clamp((progress - 0.276) / 0.092);
    const groomProgress = clamp((progress - 0.368) / 0.092);
    const peacockExitProgress = clamp((progress - 0.46) / 0.07);
    const scrapbookProgress = clamp((progress - 0.53) / 0.095);
    const beachExitProgress = clamp((progress - 0.625) / 0.07);
    const mobilProgress = clamp((progress - 0.695) / 0.205);
    const penutupProgress = clamp((progress - 0.9) / 0.1);
    const entryStarted = progress >= 0.184;
    const width = stage.clientWidth;
    const height = stage.clientHeight;
    const headerProgress = !textFontReady
      ? 0
      : prefersLessMotion
      ? Number(introProgress > 0)
      : clamp(introProgress / 0.12);
    const nameProgress = textFontReady ? clamp((introProgress - 0.12) / 0.72) : 0;
    const introFade = prefersLessMotion
      ? Number(verseProgress < 0.1)
      : 1 - easeInOut(verseProgress / 0.1);
    const cameraPan = prefersLessMotion
      ? 0
      : easeInOut((verseProgress - 0.1) / 0.35);
    const cameraZoom = 1 + cameraPan * 0.08;
    const backgroundShift = boundedCameraShift($('#hutan'), 0.15, width) * cameraPan;
    const lowerLandscapeShift = boundedCameraShift($('#latar-bawah'), 0.15, width) * cameraPan;
    const poolShift = boundedCameraShift($('#kolam'), 0.15, width) * cameraPan;
    const gatewayShift = boundedCameraShift($('#gerbang-lapis'), 0.45, width) * cameraPan;
    const decorationShift = boundedCameraShift($('#dekorasi-lapis'), 0.7, width) * cameraPan;
    const headingProgress = prefersLessMotion
      ? Number(verseProgress >= 0.55)
      : easeInOut((verseProgress - 0.35) / 0.2);
    const verseRevealProgress = prefersLessMotion
      ? Number(verseProgress >= 0.85)
      : clamp((verseProgress - 0.5) / 0.35);
    const darknessProgress = prefersLessMotion
      ? Number(verseProgress >= 0.55)
      : easeInOut((verseProgress - 0.35) / 0.2);
    const particlesProgress = prefersLessMotion
      ? Number(verseProgress >= 0.45)
      : easeInOut((verseProgress - 0.25) / 0.2);
    const gateParent = $('#gerbang-lapis');
    const gateArt = $('#gapura');
    const interior = $('#isi-gapura');
    const gateWidth = gateArt.offsetWidth;
    const gateHeight = gateArt.offsetHeight;
    const gateOffsetX = gateArt.offsetLeft + gateWidth * 0.5;
    const gateOffsetY = gateArt.offsetTop + gateHeight * 0.625;
    const gateOriginX = gateParent.offsetWidth * 0.344828;
    const gateOriginY = gateParent.offsetHeight * 0.471;
    const previousGateScale = prefersLessMotion ? 1 : (1 + introProgress * 0.2) * cameraZoom;
    const previousGateY = prefersLessMotion ? 0 : -introProgress * height * 0.11;
    const centeredGateX = width * 0.5 - gateParent.offsetLeft - gateOffsetX;
    const startingGateX = prefersLessMotion
      ? 0
      : gatewayShift + (previousGateScale - 1) * (gateOffsetX - gateOriginX);
    const startingGateY = previousGateY + (previousGateScale - 1) * (gateOffsetY - gateOriginY);
    const recenterProgress = prefersLessMotion
      ? 1
      : easeInOut(entryProgress / 0.15);
    const gateScale = prefersLessMotion
      ? 1
      : entryProgress <= 0.15
      ? previousGateScale + (1 - previousGateScale) * recenterProgress
      : 1 + 5 * easeInOut((entryProgress - 0.15) / 0.55);
    const gateX = prefersLessMotion
      ? centeredGateX
      : entryProgress <= 0.15
      ? startingGateX + (centeredGateX - startingGateX) * recenterProgress
      : centeredGateX;
    const gateY = prefersLessMotion || entryProgress > 0.15
      ? 0
      : startingGateY * (1 - recenterProgress);
    const textExitProgress = prefersLessMotion
      ? Number(entryProgress >= 0.3)
      : easeInOut(entryProgress / 0.3);
    const interiorProgress = prefersLessMotion
      ? Number(entryProgress >= 0.75)
      : easeInOut((entryProgress - 0.15) / 0.6);
    const decorationExitProgress = prefersLessMotion
      ? Number(entryProgress >= 0.45)
      : easeInOut(entryProgress / 0.45);
    const gateExitProgress = prefersLessMotion
      ? Number(entryProgress >= 0.75)
      : easeInOut((entryProgress - 0.6) / 0.15);
    const interiorOpacity = prefersLessMotion
      ? Number(entryProgress >= 0.15)
      : easeInOut((entryProgress - 0.15) / 0.15);
    const gateMaskLeft = gateParent.offsetLeft + gateArt.offsetLeft;
    const gateMaskTop = gateParent.offsetTop + gateArt.offsetTop;

    if (!prefersLessMotion) {
      $('#hutan').style.transform = `translate3d(${backgroundShift}px,${introProgress * height * 0.035}px,0) scale(${(1 + introProgress * 0.13) * cameraZoom})`;
      $('#latar-bawah').style.transform = `translate3d(${lowerLandscapeShift}px,0,0) scale(${cameraZoom})`;
      $('#kolam').style.transform = `translate3d(${poolShift}px,${-introProgress * height * 0.055}px,0) scale(${(1 + introProgress * 0.08) * cameraZoom})`;
      gateParent.style.transform = `translate3d(${entryStarted ? gateX : gatewayShift}px,${entryStarted ? gateY : -introProgress * height * 0.11}px,0) scale(${entryStarted ? gateScale : previousGateScale})`;
      $('#dekorasi-lapis').style.transform = `translate3d(${decorationShift}px,0,0) scale(${entryStarted ? 1 + 4 * decorationExitProgress : 1})`;
      $('#merak').style.transform = `translate3d(${-introProgress * width * 0.12}px,${-introProgress * height * 0.04}px,0) scale(${(1 + introProgress * 0.12) * cameraZoom})`;
      $('#ornamen').style.transform = `translate3d(0,${-introProgress * height * 0.02}px,0) scale(${(1 + introProgress * 0.04) * cameraZoom})`;
      $('#kupu').style.transform = `translate3d(${introProgress * width * 0.16}px,${-introProgress * height * 0.12}px,0) scale(${(1 + introProgress * 0.1) * cameraZoom})`;
      $('#judul').style.transform = `translate3d(0,${-introProgress * height * 0.06}px,0)`;
      $('#tanggal').style.transform = `translate3d(0,${-introProgress * height * 0.04}px,0)`;
      $('#nama-pasangan').style.transform = `translate3d(0,${-introProgress * height * 0.06}px,0)`;
      $('#ayat-judul').style.transform = `translate3d(${-width * (1 - headingProgress)}px,0,0)`;
    } else {
      $('#ayat-judul').style.transform = 'none';
      gateParent.style.transform = entryStarted
        ? `translate3d(${gateX}px,${gateY}px,0) scale(${gateScale})`
        : 'none';
      $('#dekorasi-lapis').style.transform = entryStarted
        ? `translate3d(0,0,0) scale(${1 + 4 * decorationExitProgress})`
        : 'none';
    }

    gateParent.style.transformOrigin = entryStarted
      ? `${gateOffsetX}px ${gateOffsetY}px`
      : '34.4828% 47.1%';
    const interiorOriginX = width * 0.5;
    const interiorOriginY = gateMaskTop + gateArt.offsetHeight * 0.42;
    interior.style.transformOrigin = `${interiorOriginX}px ${interiorOriginY}px`;
    if (peacockExitProgress > 0 && !prefersLessMotion) {
      const zoomEase = easeInOut(peacockExitProgress);
      const baseScale = 1.06;
      const peacockScale = baseScale + zoomEase * 3.14;
      const peacockTargetY = height * 0.69;
      const startScreenY = interiorOriginY + (peacockTargetY - interiorOriginY) * baseScale;
      const currentScreenY = startScreenY + (height * 0.5 - startScreenY) * zoomEase;
      const peacockShiftY = currentScreenY - interiorOriginY - (peacockTargetY - interiorOriginY) * peacockScale;
      interior.style.transform = `translate3d(0,${peacockShiftY}px,0) scale(${peacockScale})`;
      const exitBlur = easeInOut(clamp((peacockExitProgress - 0.25) / 0.75)) * 14;
      interior.style.filter = `blur(${exitBlur}px)`;
    } else {
      interior.style.transform = `scale(${0.6 + 0.46 * interiorProgress})`;
      interior.style.filter = 'none';
    }
    interior.style.opacity = String(interiorOpacity);
    // Mask lorong: pusatkan di tengah panggung sesuai lubang gapura
    // Lubang gapura ada di tengah gambar gapura (cx ~50% lebar gapura)
    // Lebar mask = lebar gapura, posisi X = tengah panggung - setengah lebar gapura
    const maskW   = gateWidth;
    const maskH   = gateHeight;
    const maskLeft = width * 0.5 - maskW * 0.5;   // tengah panggung
    const maskTop  = gateMaskTop;

    if (entryStarted && entryProgress < 0.75) {
      interior.style.webkitMaskSize = `${maskW}px ${maskH}px`;
      interior.style.maskSize = `${maskW}px ${maskH}px`;
      interior.style.webkitMaskPosition = `${maskLeft}px ${maskTop}px`;
      interior.style.maskPosition = `${maskLeft}px ${maskTop}px`;
    } else {
      interior.style.webkitMaskImage = 'none';
      interior.style.maskImage = 'none';
    }
    if (entryStarted && entryProgress < 0.75) {
      interior.style.webkitMaskImage = 'url("assets/img/lorong-mask.png")';
      interior.style.maskImage = 'url("assets/img/lorong-mask.png")';
    }
    const frameRise = profileProgress => {
      const riseProgress = prefersLessMotion
        ? Number(profileProgress >= 0.5)
        : easeInOut(profileProgress / 0.3);
      return -height * 0.24 * riseProgress;
    };
    $('#bingkai-pilar-kiri').style.transform = `translate3d(-50%,${frameRise(brideProgress)}px,0)`;
    $('#bingkai-pilar-kanan').style.transform = `translate3d(-50%,${frameRise(groomProgress)}px,0)`;
    $('#gerbang-lapis').style.opacity = String(entryStarted ? 1 - gateExitProgress : 1);
    $('.lorong-tepi').style.opacity = String(entryStarted ? 1 - easeInOut(entryProgress / 0.15) : 1);
    $('#dekorasi-lapis').style.opacity = String(entryStarted ? 1 - decorationExitProgress : 1);
    $('#kupu-terbang').style.transform = `scale(${entryStarted ? 1 + 4 * decorationExitProgress : 1})`;
    $('#kupu-terbang').style.opacity = String(clamp((introProgress - 0.08) / 0.2) * (entryStarted ? 1 - decorationExitProgress : 1));

    const isPanning = verseProgress > 0.1 && verseProgress < 0.45 && !prefersLessMotion;
    if (isPanning && scrollY !== lastScrollY) {
      stage.style.setProperty('--camera-blur', '0.7px');
      clearTimeout(motionBlurTimer);
      motionBlurTimer = setTimeout(() => stage.style.setProperty('--camera-blur', '0px'), 90);
    } else if (!isPanning) {
      clearTimeout(motionBlurTimer);
      stage.style.setProperty('--camera-blur', '0px');
    }
    lastScrollY = scrollY;

    $('#judul').style.opacity = String(headerProgress);
    $('#judul').style.clipPath = `inset(0 ${100 - headerProgress * 100}% 0 0)`;
    $('#judul').style.opacity = String(headerProgress * introFade);
    $('#tanggal').style.opacity = String(headerProgress * introFade);
    $('#teks-tanggal').style.opacity = String(headerProgress * introFade);
    $('#nama-pasangan').style.opacity = String(introFade);
    $('#redup').style.opacity = String(verseProgress > 0 ? 0.42 * introFade : introProgress * 0.42);
    $('#ayat-redup').style.opacity = String(0.4 * darknessProgress * (entryStarted ? 1 - textExitProgress : 1));
    $('#ayat-judul').style.opacity = String(headingProgress);
    $('#ayat-partikel').style.opacity = String(particlesProgress * (entryStarted ? 1 - textExitProgress : 1));
    $('#ayat-teks').style.transform = `scale(${1 + 2.5 * textExitProgress})`;
    $('#ayat-teks').style.opacity = String(1 - textExitProgress);
    $('#ayat-teks').style.filter = prefersLessMotion ? 'none' : `blur(${textExitProgress * 1.2}px)`;
    $('#ayat-teks').setAttribute('aria-hidden', String(verseProgress < 0.35 || (entryStarted && textExitProgress >= 1)));
    const profileTextOpacity = profileProgress => {
      if (prefersLessMotion) return Number(profileProgress >= 0.4 && profileProgress < 0.85);
      const reveal = easeInOut((profileProgress - 0.26) / 0.14);
      const fade = easeInOut((profileProgress - 0.78) / 0.14);
      return reveal * (1 - fade);
    };
    const ulisTextOpacity = profileTextOpacity(brideProgress);
    const lukmanTextOpacity = profileTextOpacity(groomProgress);
    [['#profil-ul', ulisTextOpacity], ['#profil-lukman', lukmanTextOpacity]].forEach(([selector, opacity]) => {
      const profile = $(selector);
      profile.style.opacity = String(opacity);
      profile.style.transform = prefersLessMotion ? 'none' : `translate3d(0,${(1 - opacity) * 12}px,0)`;
      profile.setAttribute('aria-hidden', String(opacity < 0.05));
    });
    $('#petunjuk').style.opacity = String(1 - clamp(introProgress / 0.18));
    updateWord(namaPasangan, $('#nama-utama'), nameProgress);
    updateVerseWords(verseWords, verseRevealProgress);

    // ── Transisi masuk merak -> blur -> scene scrapbook ──────────────────────
    const scrapbookFadeIn = prefersLessMotion
      ? Number(peacockExitProgress >= 0.5 || scrapbookProgress > 0 || beachExitProgress > 0)
      : easeInOut(clamp((peacockExitProgress - 0.42) / 0.58));
    scrapbookScene.style.opacity = String(scrapbookFadeIn);
    if (prefersLessMotion) {
      scrapbookScene.style.transform = 'none';
      scrapbookScene.style.filter = 'none';
    } else if (beachExitProgress > 0) {
      const beachZoom = easeInOut(beachExitProgress);
      const beachScale = 1 + beachZoom * 3.6;
      const videoAspect = 9 / 16;
      const vidW = width / height > videoAspect ? height * videoAspect : width;
      const vidLeft = (width - vidW) * 0.5;
      const beachX = vidLeft + vidW * 0.24;
      const beachY = height * 0.84;
      const targetX = beachX + (width * 0.5 - beachX) * beachZoom;
      const targetY = beachY + (height * 0.5 - beachY) * beachZoom;
      const tx = targetX - beachX * beachScale;
      const ty = targetY - beachY * beachScale;
      scrapbookScene.style.transformOrigin = '0 0';
      scrapbookScene.style.transform = `translate3d(${tx}px,${ty}px,0) scale(${beachScale})`;
      const beachBlur = easeInOut(clamp((beachExitProgress - 0.25) / 0.75)) * 14;
      scrapbookScene.style.filter = beachBlur > 0.05 ? `blur(${beachBlur}px)` : 'none';
    } else {
      const settle = easeInOut(clamp((peacockExitProgress - 0.42) / 0.58));
      const scrapScale = 1.12 - 0.12 * settle;
      const scrapBlur = (1 - settle) * 10;
      scrapbookScene.style.transformOrigin = '50% 50%';
      scrapbookScene.style.transform = `scale(${scrapScale})`;
      scrapbookScene.style.filter = scrapBlur > 0.05 ? `blur(${scrapBlur}px)` : 'none';
    }
    scrapbookScene.setAttribute('aria-hidden', String(scrapbookFadeIn < 0.05 || beachExitProgress >= 0.98));

    if (scrapbookFadeIn >= 0.15 && !scrapbookActive) {
      scrapbookActive = true;
      if (prefersLessMotion) {
        if (scrapbookVideo.readyState >= 1) scrapbookVideo.currentTime = 7.5;
      } else if (!scrapbookEnded) {
        scrapbookVideo.play().catch(() => {});
      }
    } else if (peacockExitProgress < 0.25 && scrapbookActive) {
      scrapbookActive = false;
      scrapbookEnded = false;
      scrapbookVideo.pause();
      try { scrapbookVideo.currentTime = 0; } catch {}
    }
    // ─────────────────────────────────────────────────────────────────────────

    // ── Transisi masuk pantai kiri bawah -> blur -> scene mobil ──────────────
    const mobilScene = $('#scene-mobil');
    const mobilWrap = $('#mobil-wrap');
    const mobilCinta = $('#mobil-teks-cinta');
    const mobilTanggal = $('#mobil-teks-tanggal');
    const sceneFadeIn = prefersLessMotion
      ? Number(beachExitProgress >= 0.5 || mobilProgress > 0)
      : easeInOut(clamp((beachExitProgress - 0.42) / 0.58));
    const roadSettle = prefersLessMotion
      ? 1
      : easeInOut(clamp((beachExitProgress - 0.42) / 0.58));

    mobilScene.style.opacity = String(sceneFadeIn);
    if (prefersLessMotion) {
      mobilScene.style.transform = 'none';
      mobilScene.style.filter = 'none';
      mobilWrap.style.transform = `translate3d(-50%,${height * 1.1}px,0)`;
      mobilCinta.style.clipPath = 'inset(100% 0 0 0)';
      mobilCinta.style.opacity = '0';
      mobilTanggal.style.clipPath = 'inset(0 0 0 0)';
      mobilTanggal.style.opacity = '1';
    } else {
      const roadScale = 1.16 - 0.16 * roadSettle;
      const roadBlur = (1 - roadSettle) * 12;
      mobilScene.style.transform = `scale(${roadScale})`;
      mobilScene.style.filter = roadBlur > 0.05 ? `blur(${roadBlur}px)` : 'none';

      // Mobil diam di atas luar frame dulu (0..0.16), melaju (0.16..0.88), keluar bawah frame (0.88..1)
      const carHeight = mobilWrap.offsetHeight || height * 0.48;
      const driveProgress = clamp((mobilProgress - 0.16) / 0.72);
      const carStartTop = -carHeight - height * 0.08;
      const carEndTop = height * 1.06;
      const carTop = carStartTop + (carEndTop - carStartTop) * driveProgress;
      const carBottom = carTop + carHeight;
      mobilWrap.style.transform = `translate3d(-50%,${carTop}px,0)`;

      // Hapus nama LUKMAN ♥ ULIS tepat di bawah kap depan mobil saat melintas
      const cintaTop = height * 0.14;
      const cintaHeight = height * 0.72;
      const wipeProgress = clamp(((carBottom - carHeight * 0.12) - cintaTop) / cintaHeight);
      mobilCinta.style.clipPath = `inset(${wipeProgress * 100}% 0 0 0)`;
      mobilCinta.style.opacity = String(1 - clamp((wipeProgress - 0.96) / 0.04));

      // Munculkan detail acara & tanggal tepat di belakang buritan mobil setelah lewat
      const tanggalTop = height * 0.08;
      const tanggalHeight = height * 0.84;
      const revealProgress = clamp(((carTop + carHeight * 0.04) - tanggalTop) / tanggalHeight);
      mobilTanggal.style.clipPath = `inset(0 0 ${(1 - revealProgress) * 100}% 0)`;
      mobilTanggal.style.opacity = String(revealProgress > 0.01 ? 1 : 0);
    }
    mobilScene.setAttribute('aria-hidden', String(sceneFadeIn < 0.05 || penutupProgress >= 0.95));
    // ─────────────────────────────────────────────────────────────────────────

    // ── Scene penutup: video Wedding Getaway tanpa penutup hitam ─────────────
    const closingOpacity = prefersLessMotion
      ? Number(penutupProgress >= 0.2)
      : easeInOut(clamp(penutupProgress / 0.45));
    closingScene.style.opacity = String(closingOpacity);
    closingScene.setAttribute('aria-hidden', String(closingOpacity < 0.05));

    if (penutupProgress >= 0.15 && !closingActive) {
      closingActive = true;
      if (prefersLessMotion) {
        if (closingVideo.readyState >= 1) closingVideo.currentTime = 11.2;
        closingText.classList.add('tampil');
      } else if (!closingEnded) {
        closingVideo.play().catch(() => {
          closingText.classList.add('tampil');
        });
      }
    } else if (penutupProgress < 0.05 && closingActive) {
      closingActive = false;
      closingEnded = false;
      closingVideo.pause();
      try { closingVideo.currentTime = 0; } catch {}
      closingText.classList.remove('tampil');
    }
    // ─────────────────────────────────────────────────────────────────────────
  }

  function requestScrollUpdate() {
    if (!frame) frame = requestAnimationFrame(renderScroll);
  }
  let motionBlurTimer = 0;
  let lastScrollY = 0;
  addEventListener('scroll', requestScrollUpdate, { passive: true });
  addEventListener('resize', requestScrollUpdate, { passive: true });
  requestScrollUpdate();

  // ── Navigasi sekali scroll per transisi/bagian (tempo perlahan & sinematik) ──
  const SCENE_STOPS = [
    { progress: 0.000, duration: 1500 }, // 0: Pembuka (awan intro)
    { progress: 0.092, duration: 2200 }, // 1: Save the Date & ULIS & LUKMAN
    { progress: 0.184, duration: 3400 }, // 2: Q.S. Ar-Rum : 21 (masuk pelan kata demi kata)
    { progress: 0.276, duration: 3200 }, // 3: Masuk lorong gapura pelan (foto pilar belum naik)
    { progress: 0.335, duration: 2000 }, // 4: Foto & profil ULIS naik
    { progress: 0.427, duration: 2000 }, // 5: Foto & profil LUKMAN naik
    { progress: 0.550, duration: 2400 }, // 6: Zoom tengah merak + blur -> Scrapbook Senja
    { progress: 0.720, duration: 2400 }, // 7: Zoom pantai kiri bawah + blur -> Jalan & LUKMAN ♥ ULIS
    { progress: 0.878, duration: 8500 }, // 8: Mobil melintas sangat pelan -> detail acara tampil penuh
    { progress: 1.000, duration: 2000 }  // 9: Video penutup & ucapan terima kasih
  ];
  let isTransitioning = false;
  let snapCooldownUntil = 0;
  let snapRaf = 0;
  let touchStartY = null;
  let touchHandled = false;
  let lastWheelAt = 0;
  let lastAbsDeltaY = 0;

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function easeInOutSine(t) {
    return -(Math.cos(Math.PI * t) - 1) / 2;
  }

  function currentProgress() {
    const distance = Math.max(1, story.offsetHeight - innerHeight);
    return clamp(scrollY / distance);
  }

  function findNextStopIndex(direction) {
    const now = currentProgress();
    const eps = 0.008;
    if (direction > 0) {
      for (let i = 0; i < SCENE_STOPS.length; i++) {
        if (SCENE_STOPS[i].progress > now + eps) return i;
      }
      return SCENE_STOPS.length - 1;
    }
    for (let i = SCENE_STOPS.length - 1; i >= 0; i--) {
      if (SCENE_STOPS[i].progress < now - eps) return i;
    }
    return 0;
  }

  function goToStop(index) {
    const clampedIndex = Math.max(0, Math.min(SCENE_STOPS.length - 1, index));
    const stop = SCENE_STOPS[clampedIndex];
    const distance = Math.max(1, story.offsetHeight - innerHeight);
    const startY = scrollY;
    const targetY = Math.round(stop.progress * distance);

    if (Math.abs(targetY - startY) < 2) {
      snapCooldownUntil = performance.now() + 180;
      return;
    }

    if (snapRaf) cancelAnimationFrame(snapRaf);
    if (prefersLessMotion) {
      scrollTo(0, targetY);
      renderScroll();
      snapCooldownUntil = performance.now() + 200;
      return;
    }

    isTransitioning = true;
    const isCarDriveForward = currentProgress() < 0.8 && clampedIndex === 8;
    const goingBackToRoad = currentProgress() > 0.8 && clampedIndex === 7;
    const duration = goingBackToRoad ? 4500 : stop.duration;
    const useGentleEasing = isCarDriveForward || goingBackToRoad;
    const startTime = performance.now();

    function step(now) {
      const t = clamp((now - startTime) / duration);
      const eased = useGentleEasing ? easeInOutSine(t) : easeInOutCubic(t);
      scrollTo(0, startY + (targetY - startY) * eased);
      renderScroll();
      if (t < 1) {
        snapRaf = requestAnimationFrame(step);
      } else {
        snapRaf = 0;
        isTransitioning = false;
        snapCooldownUntil = performance.now() + 200;
      }
    }
    snapRaf = requestAnimationFrame(step);
  }

  function triggerStep(direction) {
    if (isTransitioning || performance.now() < snapCooldownUntil) return;
    const nextIndex = findNextStopIndex(direction);
    goToStop(nextIndex);
  }

  addEventListener('wheel', event => {
    event.preventDefault();
    const now = performance.now();
    const absDelta = Math.abs(event.deltaY);
    const isMomentumTail = now - lastWheelAt < 80 && absDelta <= lastAbsDeltaY * 1.15;
    lastWheelAt = now;
    lastAbsDeltaY = absDelta;
    if (isMomentumTail || absDelta < 8) return;
    triggerStep(event.deltaY > 0 ? 1 : -1);
  }, { passive: false });

  addEventListener('touchstart', event => {
    if (event.touches.length !== 1) return;
    touchStartY = event.touches[0].clientY;
    touchHandled = false;
  }, { passive: true });

  addEventListener('touchmove', event => {
    if (touchStartY === null || event.touches.length !== 1) return;
    event.preventDefault();
    if (touchHandled) return;
    const deltaY = touchStartY - event.touches[0].clientY;
    if (Math.abs(deltaY) >= 28) {
      touchHandled = true;
      triggerStep(deltaY > 0 ? 1 : -1);
    }
  }, { passive: false });

  addEventListener('touchend', () => {
    touchStartY = null;
    touchHandled = false;
  }, { passive: true });

  addEventListener('touchcancel', () => {
    touchStartY = null;
    touchHandled = false;
  }, { passive: true });

  addEventListener('keydown', event => {
    if (event.target && /input|textarea|select/i.test(event.target.tagName)) return;
    if (event.key === 'ArrowDown' || event.key === 'PageDown' || event.key === ' ') {
      event.preventDefault();
      triggerStep(1);
    } else if (event.key === 'ArrowUp' || event.key === 'PageUp') {
      event.preventDefault();
      triggerStep(-1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      if (!isTransitioning) goToStop(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      if (!isTransitioning) goToStop(SCENE_STOPS.length - 1);
    }
  });
  // ──────────────────────────────────────────────────────────────────────────

  introVideo.addEventListener('ended', () => {
    introVideo.hidden = true;
  });
  scrapbookVideo.addEventListener('ended', () => {
    scrapbookEnded = true;
    scrapbookVideo.pause();
  });
  closingVideo.addEventListener('timeupdate', () => {
    if (closingActive && closingVideo.currentTime >= 4.2) {
      closingText.classList.add('tampil');
    }
  });
  closingVideo.addEventListener('ended', () => {
    closingEnded = true;
    closingVideo.pause();
    closingText.classList.add('tampil');
  });
  if (prefersLessMotion) introVideo.hidden = true;
  else introVideo.load();

  function startIntro() {
    stage.classList.add('intro-mulai');
    mulaiMusik();
    if (prefersLessMotion) {
      introVideo.hidden = true;
      return;
    }
    introVideo.currentTime = 0;
    introVideo.play().catch(error => {
      introVideo.hidden = true;
      status.textContent = 'Video pembuka tidak dapat diputar.';
      console.error('Video pembuka gagal diputar:', error);
    });
  }

  // ── Musik latar ──────────────────────────────────────────────────────────────
  const audio = $('#musik-bg');

  function mulaiMusik() {
    audio.volume = 0;
    audio.play().then(() => {
      let vol = 0;
      const fadeIn = setInterval(() => {
        vol = Math.min(vol + 0.05, 0.65);
        audio.volume = vol;
        if (vol >= 0.65) clearInterval(fadeIn);
      }, 100);
    }).catch(() => {
      const unlock = () => {
        audio.volume = 0.65;
        audio.play().catch(() => {});
        document.removeEventListener('click',      unlock);
        document.removeEventListener('touchstart', unlock);
        document.removeEventListener('keydown',    unlock);
        document.removeEventListener('wheel',      unlock);
        document.removeEventListener('scroll',     unlock);
      };
      document.addEventListener('click',      unlock, { once: true });
      document.addEventListener('touchstart', unlock, { once: true });
      document.addEventListener('keydown',    unlock, { once: true });
      document.addEventListener('wheel',      unlock, { once: true });
      document.addEventListener('scroll',     unlock, { once: true });
    });
  }
  // ─────────────────────────────────────────────────────────────────────────────

  const imagesReady = Promise.all([...document.images].map(waitForImage));
  const fontsReady = document.fonts
    ? Promise.all([
      document.fonts.load('800 34px "Playfair Display"', 'ULIS&LUKMAN'),
      document.fonts.load('600 18px "Playfair Display"', verseText),
      document.fonts.load('400 38px Kaligrafi', 'Q.S. Ar-Rum : 21'),
      document.fonts.ready
    ]).then(fontSets => {
      if (fontSets.slice(0, 3).some(fonts => !fonts.length)) {
        status.textContent = 'Sebagian font gagal dimuat; font pengganti digunakan.';
        console.error('Font untuk teks undangan tidak tersedia.');
      }
    }).catch(error => {
      status.textContent = 'Sebagian font gagal dimuat; font pengganti digunakan.';
      console.error('Font teks undangan gagal dimuat:', error);
    })
    : Promise.resolve();
  fontsReady.then(() => {
    textFontReady = true;
    requestScrollUpdate();
  });
  const videoReady = prefersLessMotion ? Promise.resolve() : waitForVideo(introVideo);
  Promise.all([imagesReady, fontsReady, videoReady]).then(() => {
    requestScrollUpdate();
    startIntro();
  }).catch(error => {
    status.textContent = 'Sebagian gambar atau video pembuka gagal dimuat.';
    introVideo.hidden = true;
    stage.classList.add('intro-mulai');
    console.error('Gagal memuat aset undangan:', error);
  });
})();
