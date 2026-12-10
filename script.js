
document.addEventListener("DOMContentLoaded", () => {

  // ==========================================
  // SETTINGS
  // ==========================================

  const TOTAL_PHOTOS = 50;

  const photoFiles = [
    "IMG_20260113_155227_290.jpg",
    "IMG_20260113_160405_109.jpg",
    "IMG_20260113_160406_774.jpg",
    "IMG_20260113_160409_197.jpg",
    "IMG_20260113_160415_085.jpg",
    "IMG_20260113_160420_831.jpg",
    "IMG_20260113_160424_112.jpg",
    "IMG_20260113_160425_561.jpg",
    "IMG_20260113_160427_144.jpg",
    "IMG_20260113_161211_602.jpg",
    "IMG_20260113_161252_513.jpg",
    "IMG_20260113_161254_688.jpg",
    "IMG_20260113_161310_286.jpg",
    "IMG_20260113_161311_985.jpg",
    "IMG_20260113_161313_675.jpg",
    "IMG_20260113_161315_282.jpg",
    "IMG_20260113_161318_513.jpg",
    "IMG_20260113_161337_301.jpg",
    "IMG_20260113_161510_879.jpg",
    "IMG_20260131_012755_175.jpg",
    "IMG_20260131_012801_398.jpg",
    "IMG_20260301_145820_733.jpg",
    "IMG_20260301_155519_019.jpg",
    "IMG_20260309_011237_972.jpg",
    "IMG_20260309_011258_793.jpg",
    "IMG_20260309_011300_907.jpg",
    "IMG_20260309_011302_507.jpg",
    "IMG_20260329_183021_125.jpg",
    "IMG_20260329_183033_509.jpg",
    "IMG_20260329_183036_380.jpg",
    "IMG_20260609_125708_090.jpg",
    "IMG_20260609_125717_151.jpg",
    "IMG_20260609_125720_557.jpg",
    "Snapchat-1136919921.jpg",
    "Snapchat-1425397626.jpg",
    "Snapchat-1599750746.jpg",
    "Snapchat-1797163783.jpg",
    "Snapchat-204805000.jpg",
    "Snapchat-228094425.jpg",
    "Snapchat-248980230.jpg",
    "Snapchat-262198797.jpg",
    "Snapchat-412408854.jpg",
    "Snapchat-422812956.jpg",
    "Snapchat-46564861.jpg",
    "Snapchat-473366138.jpg",
    "Snapchat-500372377.jpg",
    "Snapchat-544924990.jpg",
    "Snapchat-764333692.jpg",
    "Snapchat-829465564.jpg",
    "Snapchat-866842522.jpg"
  ];

  const captions = [
    "A little moment, a forever feeling. 💗",
    "One of my favourite memories.",
    "A beautiful piece of our story.",
    "Some moments deserve forever.",
    "My favourite kind of happiness.",
    "A memory I want to keep close.",
    "A little smile, a lot of love.",
    "The magic of being us.",
    "One picture, countless feelings.",
    "My favourite universe is ours.",
    "A moment worth remembering.",
    "A beautiful chapter of us.",
    "Little things, big feelings.",
    "A memory wrapped in love.",
    "You make ordinary moments special.",
    "A little piece of forever.",
    "Some memories never fade.",
    "My heart remembers this.",
    "A beautiful moment in time.",
    "Forever a favourite.",
    "A smile I never want to forget.",
    "A moment made of magic.",
    "The sweetest little memory.",
    "A story I love being part of.",
    "One more reason to smile.",
    "My favourite kind of chaos.",
    "A memory full of warmth.",
    "A little happiness captured.",
    "Every picture has a feeling.",
    "This one stays in my heart.",
    "A moment I cherish.",
    "A little sunshine in my universe.",
    "A beautiful memory, always.",
    "A piece of our journey.",
    "A moment full of butterflies.",
    "A memory close to my heart.",
    "One of life's sweetest moments.",
    "Our story, one memory at a time.",
    "A little magic called us.",
    "My favourite person, my favourite memories.",
    "A moment worth a thousand words.",
    "A memory I will always treasure.",
    "A little forever in a photograph.",
    "You and me, a lovely memory.",
    "A moment that makes me smile.",
    "The universe gave me this memory.",
    "Another page in our story.",
    "A memory made with love.",
    "A little happiness called you.",
    "And there will always be more memories. 💗"
  ];

  // ==========================================
  // ELEMENTS
  // ==========================================

  const introScreen = document.getElementById("introScreen");
  const enterButton = document.getElementById("enterButton");
  const mainExperience = document.getElementById("mainExperience");

  const chapters = [...document.querySelectorAll(".chapter")];
  const backButton = document.getElementById("backButton");
  const nextButton = document.getElementById("nextButton");
  const chapterLabel = document.getElementById("chapterLabel");
  const progressBar = document.getElementById("progressBar");
  const chapterDots = [...document.querySelectorAll("#chapterDots span")];

  const bgMusic = document.getElementById("bgMusic");
  const musicToggle = document.getElementById("musicToggle");
  const musicIndicator = document.getElementById("musicIndicator");
  const musicStatus = document.getElementById("musicStatus");

  const orbitHeart = document.getElementById("orbitHeart");
  const heartMessage = document.getElementById("heartMessage");

  const photoCard = document.getElementById("photoCard");
  const memoryImage = document.getElementById("memoryImage");
  const photoCounter = document.getElementById("photoCounter");
  const photoCaption = document.getElementById("photoCaption");
  const photoPrev = document.getElementById("photoPrev");
  const photoNext = document.getElementById("photoNext");
  const galleryDots = document.getElementById("galleryDots");

  const confessionButton = document.getElementById("confessionButton");
  const confession = document.getElementById("confession");
  const finalTitle = document.querySelector(".final-title");
  const finalDescription = document.querySelector(".final-description");
  const finalHeart = document.getElementById("finalHeart");

  // ==========================================
  // STATE
  // ==========================================

  let currentChapter = 0;
  let currentPhoto = 0;
  let musicPlaying = false;
  let touchStartX = 0;

  const chapterNames = [
    "OUR UNIVERSE",
    "MY FEELINGS",
    "OUR MEMORIES",
    "A NEW BEGINNING",
    "MY CONFESSION",
    "MY LAKSHITA",
    "50 LITTLE MEMORIES",
    "WE MADE IT THIS FAR",
    "I'LL CHOOSE YOU",
    "MY WIFEY FOR ETERNITY",
    "RISHABHHH LOVES LAKSHITAAA"
  ];

  // ==========================================
  // MUSIC
  // ==========================================

  bgMusic.volume = 0.45;

  async function playMusic() {
    try {
      await bgMusic.play();
      musicPlaying = true;
      updateMusicUI();
    } catch (error) {
      musicPlaying = false;
      updateMusicUI();
      console.warn("Music needs another user interaction:", error);
    }
  }

  function pauseMusic() {
    bgMusic.pause();
    musicPlaying = false;
    updateMusicUI();
  }

  function updateMusicUI() {
    musicIndicator.classList.toggle("paused", !musicPlaying);
    musicStatus.textContent = musicPlaying ? "MUSIC ON" : "MUSIC OFF";
    musicToggle.textContent = musicPlaying ? "♫" : "♪";
  }

  musicToggle.addEventListener("click", () => {
    if (musicPlaying) {
      pauseMusic();
    } else {
      playMusic();
    }
  });

  bgMusic.addEventListener("ended", () => {
    // The audio element is set to loop.
    // This is only a safety fallback.
    playMusic();
  });

  // ==========================================
  // ENTER EXPERIENCE
  // ==========================================

  enterButton.addEventListener("click", async () => {
    introScreen.classList.remove("active");
    introScreen.classList.add("hidden");

    mainExperience.classList.remove("hidden");

    await playMusic();

    showChapter(0);

    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // ==========================================
  // CHAPTER NAVIGATION
  // ==========================================

  function showChapter(index) {
    if (index < 0 || index >= chapters.length) return;

    currentChapter = index;

    chapters.forEach((chapter, i) => {
      chapter.classList.toggle("active", i === index);
    });

    chapterLabel.textContent = chapterNames[index];

    progressBar.style.width =
      `${((index + 1) / chapters.length) * 100}%`;

    chapterDots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });

    backButton.disabled = index === 0;

    nextButton.disabled = index === chapters.length - 1;

    nextButton.textContent =
      index === chapters.length - 1 ? "FINISH ♡" : "NEXT →";

    if (index === 2) {
      updatePhoto();
    }

    if (index === 5) startDialogue();
    else stopDialogue();

    if (index === 6) {
      renderFilmFrame();
      startFilm();
    } else {
      pauseFilm();
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  backButton.addEventListener("click", () => {
    showChapter(currentChapter - 1);
  });

  nextButton.addEventListener("click", () => {
    if (currentChapter < chapters.length - 1) {
      showChapter(currentChapter + 1);
    }
  });

  chapterDots.forEach((dot, index) => {
    dot.style.cursor = "pointer";

    dot.addEventListener("click", () => {
      showChapter(index);
    });
  });

  // ==========================================
  // INTERACTIVE HEART
  // ==========================================

  const heartMessages = [
    "You are my favourite little universe. 💗",
    "My babby, you make my world softer.",
    "A little smile from you means so much.",
    "You deserve love that feels safe.",
    "I hope this new chapter brings us peace.",
    "You're my favourite person to adore.",
    "My cutuu, never forget your worth. 💗"
  ];

  let heartIndex = 0;

  orbitHeart.addEventListener("click", () => {
    heartIndex = (heartIndex + 1) % heartMessages.length;

    heartMessage.textContent = heartMessages[heartIndex];

    orbitHeart.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.2) rotateY(20deg)" },
        { transform: "scale(1)" }
      ],
      { duration: 500, easing: "ease-out" }
    );

    createBurst(window.innerWidth / 2, window.innerHeight / 2, 8);
  });

  // ==========================================
  // 50 PHOTO GALLERY
  // ==========================================

  function createGalleryDots() {
    galleryDots.innerHTML = "";

    photoFiles.forEach((_, index) => {
      const dot = document.createElement("button");

      dot.type = "button";
      dot.setAttribute("aria-label", `Show memory ${index + 1}`);

      dot.addEventListener("click", () => {
        currentPhoto = index;
        updatePhoto();
      });

      galleryDots.appendChild(dot);
    });
  }

  function updatePhoto() {
    const dots = [...galleryDots.children];

    photoCounter.textContent =
      `${String(currentPhoto + 1).padStart(2, "0")} / ${TOTAL_PHOTOS}`;

    photoCaption.textContent =
      captions[currentPhoto] || "A beautiful memory. 💗";

    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentPhoto);
    });

    photoCard.classList.add("changing");

    window.setTimeout(() => {
      memoryImage.src = photoFiles[currentPhoto];
      memoryImage.alt = `Our memory ${currentPhoto + 1}`;

      photoCard.classList.remove("changing");
    }, 220);
  }

  function changePhoto(direction) {
    currentPhoto =
      (currentPhoto + direction + TOTAL_PHOTOS) % TOTAL_PHOTOS;

    updatePhoto();
  }

  photoPrev.addEventListener("click", () => changePhoto(-1));
  photoNext.addEventListener("click", () => changePhoto(1));

  createGalleryDots();
  updatePhoto();

  // SWIPE SUPPORT

  const galleryStage = document.getElementById("galleryStage");

  galleryStage.addEventListener("touchstart", (event) => {
    touchStartX = event.changedTouches[0].screenX;
  }, { passive: true });

  galleryStage.addEventListener("touchend", (event) => {
    const endX = event.changedTouches[0].screenX;
    const difference = endX - touchStartX;

    if (Math.abs(difference) > 45) {
      changePhoto(difference < 0 ? 1 : -1);
    }
  }, { passive: true });

  // ==========================================
  // FINAL CONFESSION
  // ==========================================

  confessionButton.addEventListener("click", () => {
    confession.classList.remove("hidden");
    confessionButton.classList.add("hidden");
    finalTitle.classList.add("hidden");
    finalDescription.classList.add("hidden");

    finalHeart.animate(
      [
        { transform: "scale(1)" },
        { transform: "scale(1.5)" },
        { transform: "scale(1)" }
      ],
      { duration: 900, easing: "ease-out" }
    );

    for (let i = 0; i < 45; i++) {
      window.setTimeout(() => {
        createBurst(
          Math.random() * window.innerWidth,
          Math.random() * window.innerHeight,
          1
        );
      }, i * 30);
    }

    setTimeout(() => {
      confession.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 300);
  });


  // ==========================================
  // CHAPTER 6: HER PORTRAIT + MOVING DIALOGUE
  // ==========================================
  const herPortrait = document.getElementById("herPortrait");
  const herDialogueText = document.getElementById("herDialogueText");
  const herDialogueMessages = [
    "Helloooo myyy babbyyy, youuu aree soo preciousss to meee. 💗",
    "Myyy cutuuu Lakshitaaa, neverr forgett howw specialll youuu areee.",
    "Yourrr smileee deserves a thousandd beautifulll reasonss to appearrr.",
    "My penguinnn, I hopeee lifeee is alwaysss gentleee withh yourrr hearttt. 💗",
    "I LOVEEE YOUUU SOO MUCHH, myyy sweetesttt girllll."
  ];
  let dialogueIndex = 0;
  let dialogueTimer = null;

  function showNextDialogue() {
    if (!herDialogueText) return;
    herDialogueText.classList.add("dialogue-out");
    window.setTimeout(() => {
      dialogueIndex = (dialogueIndex + 1) % herDialogueMessages.length;
      herDialogueText.textContent = herDialogueMessages[dialogueIndex];
      herDialogueText.classList.remove("dialogue-out");
      herDialogueText.classList.add("dialogue-in");
      window.setTimeout(() => herDialogueText.classList.remove("dialogue-in"), 550);
    }, 260);
  }

  function startDialogue() {
    if (dialogueTimer || !herDialogueText) return;
    dialogueTimer = window.setInterval(showNextDialogue, 3200);
  }

  function stopDialogue() {
    if (dialogueTimer) window.clearInterval(dialogueTimer);
    dialogueTimer = null;
  }

  // ==========================================
  // CHAPTER 7: 50-PHOTO VIDEO-STYLE REEL
  // ==========================================
  const memoryFilmImage = document.getElementById("memoryFilmImage");
  const filmCounter = document.getElementById("filmCounter");
  const filmProgress = document.getElementById("filmProgress");
  const filmCaption = document.getElementById("filmCaption");
  const filmPlayPause = document.getElementById("filmPlayPause");
  const filmReplay = document.getElementById("filmReplay");
  let filmIndex = 0;
  let filmTimer = null;
  const FILM_INTERVAL = 800;

  // Dreamy heart made from the same uploaded photos.
  const heartPhotoMosaic = document.getElementById("heartPhotoMosaic");
  function buildHeartPhotoMosaic() {
    if (!heartPhotoMosaic || heartPhotoMosaic.dataset.ready === "true") return;
    const heartRows = [
      [1, 2, 3, 6, 7, 8],
      [0, 1, 2, 3, 6, 7, 8, 9],
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      [1, 2, 3, 4, 5, 6, 7, 8],
      [2, 3, 4, 5, 6, 7],
      [4, 5]
    ];
    let tileIndex = 0;
    heartRows.forEach((columns, row) => {
      columns.forEach((column) => {
        const tile = document.createElement("span");
        tile.className = "heart-photo-tile";
        const photo = document.createElement("img");
        photo.src = photoFiles[tileIndex % photoFiles.length];
        photo.dataset.tileIndex = String(tileIndex);
        photo.alt = "";
        photo.loading = "eager";
        tile.style.gridRow = String(row + 1);
        tile.style.gridColumn = String(column + 1);
        tile.style.setProperty("--tile-delay", `${(tileIndex % 15) * 55}ms`);
        tile.appendChild(photo);
        heartPhotoMosaic.appendChild(tile);
        tileIndex++;
      });
    });
    heartPhotoMosaic.dataset.ready = "true";
  }

  // Build the 50-photo heart before the final-page slideshow starts.
  buildHeartPhotoMosaic();

  function renderFilmFrame() {
    if (!memoryFilmImage) return;
    memoryFilmImage.classList.add("film-changing");
    const nextSrc = photoFiles[filmIndex];
    if (heartPhotoMosaic) {
      heartPhotoMosaic.querySelectorAll(".heart-photo-tile img").forEach((tileImage) => {
        const tileIndex = Number(tileImage.dataset.tileIndex || 0);
        tileImage.src = photoFiles[(filmIndex + tileIndex) % photoFiles.length];
      });
    }
    const preload = new Image();
    preload.onload = () => {
      memoryFilmImage.src = nextSrc;
      memoryFilmImage.alt = `Lakshita memory ${filmIndex + 1} of 50`;
      memoryFilmImage.classList.remove("film-changing");
    };
    preload.onerror = () => {
      memoryFilmImage.src = nextSrc;
      memoryFilmImage.classList.remove("film-changing");
    };
    preload.src = nextSrc;
    filmCounter.textContent = `${String(filmIndex + 1).padStart(2, "0")} / ${TOTAL_PHOTOS}`;
    filmProgress.style.width = `${((filmIndex + 1) / TOTAL_PHOTOS) * 100}%`;
    filmCaption.textContent = captions[filmIndex] || "A little memory, made with love. 💗";
  }

  function advanceFilm() {
    filmIndex = (filmIndex + 1) % TOTAL_PHOTOS;
    renderFilmFrame();
  }

  function startFilm() {
    if (filmTimer) return;
    filmPlayPause.textContent = "Ⅱ PAUSE";
    filmTimer = window.setInterval(advanceFilm, FILM_INTERVAL);
  }

  function pauseFilm() {
    if (filmTimer) window.clearInterval(filmTimer);
    filmTimer = null;
    if (filmPlayPause) filmPlayPause.textContent = "▶ PLAY";
  }

  function replayFilm() {
    pauseFilm();
    filmIndex = 0;
    renderFilmFrame();
    startFilm();
  }

  filmPlayPause.addEventListener("click", () => {
    if (filmTimer) pauseFilm();
    else startFilm();
  });
  filmReplay.addEventListener("click", replayFilm);

  // Preload the first portrait from the existing, unchanged photo collection.
  if (herPortrait) herPortrait.src = photoFiles[0];
  renderFilmFrame();

  // ==========================================
  // FLOATING HEART PARTICLES
  // ==========================================

  function createBurst(x, y, count = 5) {
    const symbols = ["💗", "♡", "✧", "♥", "✨"];

    for (let i = 0; i < count; i++) {
      const particle = document.createElement("span");

      particle.textContent =
        symbols[Math.floor(Math.random() * symbols.length)];

      particle.style.position = "fixed";
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.zIndex = "50";
      particle.style.pointerEvents = "none";
      particle.style.fontSize = `${12 + Math.random() * 16}px`;

      document.body.appendChild(particle);

      const angle = Math.random() * Math.PI * 2;
      const distance = 35 + Math.random() * 100;

      particle.animate(
        [
          {
            transform: "translate(0,0) scale(.5)",
            opacity: 1
          },
          {
            transform:
              `translate(${Math.cos(angle) * distance}px,
              ${Math.sin(angle) * distance}px) scale(1.3)`,
            opacity: 0
          }
        ],
        {
          duration: 900 + Math.random() * 500,
          easing: "ease-out"
        }
      ).onfinish = () => particle.remove();
    }
  }

  // ==========================================
  // 3D MOUSE DEPTH EFFECT
  // ==========================================

  const tiltScenes = [...document.querySelectorAll(".scene")];

  const canHover = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches;

  if (canHover) {
    window.addEventListener("mousemove", (event) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;

      tiltScenes.forEach((scene) => {
        if (!scene.closest(".chapter.active")) return;

        scene.style.transform =
          `rotateY(${x * 3}deg) rotateX(${-y * 3}deg)`;
      });
    });

    window.addEventListener("mouseleave", () => {
      tiltScenes.forEach((scene) => {
        scene.style.transform = "";
      });
    });
  }

  // ==========================================
  // 3D STARFIELD CANVAS
  // ==========================================

  const canvas = document.getElementById("universe");
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  let stars = [];

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    width = window.innerWidth;
    height = window.innerHeight;

    canvas.width = width * dpr;
    canvas.height = height * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const starCount = Math.min(
      180,
      Math.floor((width * height) / 5000)
    );

    stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 1 + 0.2,
      size: Math.random() * 1.5 + 0.3,
      phase: Math.random() * Math.PI * 2
    }));
  }

  function drawStars(time) {
    ctx.clearRect(0, 0, width, height);

    stars.forEach((star) => {
      const alpha =
        0.25 + Math.abs(Math.sin(time * 0.001 + star.phase)) * 0.65;

      ctx.beginPath();

      ctx.arc(
        star.x,
        star.y,
        star.size * star.z,
        0,
        Math.PI * 2
      );

      ctx.fillStyle = `rgba(255, 218, 255, ${alpha})`;
      ctx.fill();
    });
  }

  let animationFrame;

  function animateUniverse(time) {
    drawStars(time);

    if (!reducedMotion) {
      animationFrame = requestAnimationFrame(animateUniverse);
    }
  }

  resizeCanvas();

  if (reducedMotion) {
    drawStars(0);
  } else {
    animationFrame = requestAnimationFrame(animateUniverse);
  }

  window.addEventListener("resize", resizeCanvas);

  // ==========================================
  // KEYBOARD CONTROLS
  // ==========================================

  document.addEventListener("keydown", (event) => {
    if (mainExperience.classList.contains("hidden")) return;

    if (event.key === "ArrowRight") {
      if (currentChapter === 2) {
        changePhoto(1);
      } else {
        showChapter(Math.min(currentChapter + 1, chapters.length - 1));
      }
    }

    if (event.key === "ArrowLeft") {
      if (currentChapter === 2) {
        changePhoto(-1);
      } else {
        showChapter(Math.max(currentChapter - 1, 0));
      }
    }
  });

  // ==========================================
  // STARTUP
  // ==========================================

  updateMusicUI();

  showChapter(0);

  console.log("R ♡ L — Universe successfully initialized.");

});
