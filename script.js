(function () {
  "use strict";

  var VAULT_CODE = "2026";
  var loveAccepted = false;
  var noCount = 0;
  var teaseLines = [
    "Are you sure? Think again, birthday girl...",
    "That button is getting smaller for a reason.",
    "Don't lie to yourself, Kylia.",
    "Almost gone... you already know the answer.",
    "Okay fine, I removed the wrong button for you."
  ];
  var screens = Array.prototype.slice.call(document.querySelectorAll(".screen"));

  function showScreen(id) {
    if (id !== "intro" && !loveAccepted) {
      id = "intro";
    }
    var target = document.getElementById("screen-" + id);
    if (!target) return;
    screens.forEach(function (s) { s.classList.remove("is-active"); });
    target.classList.add("is-active");
    try { window.scrollTo(0, 0); } catch (e) {}
  }

  document.addEventListener("click", function (e) {
    var nav = e.target.closest ? e.target.closest("[data-go]") : null;
    if (nav) {
      e.preventDefault();
      showScreen(nav.getAttribute("data-go"));
    }
  });

  var yesBtn = document.getElementById("love-yes-btn");
  var noBtn = document.getElementById("love-no-btn");
  var teaseEl = document.getElementById("love-tease");

  if (noBtn && yesBtn) {
    noBtn.addEventListener("click", function () {
      noCount += 1;
      var noScale = Math.max(0.22, 1 - noCount * 0.18);
      var yesScale = Math.min(2.05, 1 + noCount * 0.22);

      noBtn.style.transform = "scale(" + noScale.toFixed(2) + ")";
      noBtn.style.opacity = String(Math.max(0, 1 - noCount * 0.2));
      yesBtn.style.transform = "scale(" + yesScale.toFixed(2) + ")";

      if (teaseEl) {
        teaseEl.hidden = false;
        teaseEl.textContent = teaseLines[Math.min(noCount - 1, teaseLines.length - 1)];
      }

      if (noCount >= 5) {
        noBtn.style.display = "none";
      }
    });

    yesBtn.addEventListener("click", function () {
      loveAccepted = true;
      showScreen("hub");
    });
  }

  // Subtle rising gold embers
  (function initSparks() {
    var layer = document.getElementById("spark-layer");
    if (!layer) return;
    for (var i = 0; i < 24; i++) {
      var sp = document.createElement("span");
      sp.className = "spark";
      var sz = 2 + Math.random() * 3;
      sp.style.width = sz + "px";
      sp.style.height = sz + "px";
      sp.style.left = (Math.random() * 100) + "%";
      sp.style.animationDuration = (8 + Math.random() * 10) + "s";
      sp.style.animationDelay = (-Math.random() * 10) + "s";
      layer.appendChild(sp);
    }
  })();

  var defaultCaptions = {
    hot: ["Effortlessly unfair.", "Main-character energy on full volume.", "Honestly, no caption could compete."],
    cute: ["The smile that ruins my focus.", "Softest vibe in the room.", "Zero effort, 100% adorable."],
    candid: ["Unposed, still unbeatable.", "Caught in your best natural element.", "Proof you don't even need a filter."],
    fav: ["Forever one of my favorite frames.", "If I had to pick one, it's this one.", "Pure Kylia energy."]
  };

  var appData = {
    photos: [
      { src: "./hot_1.jpg", category: "hot", caption: "Effortlessly unfair." },
      { src: "./hot_2.jpg", category: "hot", caption: "Main-character energy on full volume." },
      { src: "./cute_1.jpg", category: "cute", caption: "The smile that ruins my focus." },
      { src: "./cute_2.jpg", category: "cute", caption: "Softest vibe in the room." },
      { src: "./candid_1.jpg", category: "candid", caption: "Unposed, still unbeatable." },
      { src: "./fav_1.jpg", category: "fav", caption: "Forever one of my favorite frames." }
    ],
    compliments: [
      "You walk into a room and the whole vibe quietly shifts.",
      "Your laugh is still one of the best sounds I know.",
      "You don't have to try to be magnetic—it's just your default.",
      "Sharp mind, soft heart, undefeated combo.",
      "The world genuinely feels brighter when you're in a good mood.",
      "Never forget how rare your energy actually is."
    ]
  };

  function detectCategory(filename) {
    var low = filename.toLowerCase();
    if (low.indexOf("hot") === 0) return "hot";
    if (low.indexOf("cute") === 0) return "cute";
    if (low.indexOf("candid") === 0) return "candid";
    return "fav";
  }

  function buildPhotoObjects(filenames) {
    var counts = { hot: 0, cute: 0, candid: 0, fav: 0 };
    return filenames.map(function (name) {
      var clean = name.replace(/^\.\//, "");
      var cat = detectCategory(clean);
      var caps = defaultCaptions[cat] || defaultCaptions.fav;
      var cap = caps[(counts[cat] || 0) % caps.length];
      counts[cat] = (counts[cat] || 0) + 1;
      return { src: "./" + clean, category: cat, caption: cap };
    });
  }

  function renderGallery(filter) {
    var grid = document.getElementById("gallery-grid");
    if (!grid) return;
    grid.innerHTML = "";
    var list = appData.photos.filter(function (p) {
      return filter === "all" || p.category === filter;
    });
    list.forEach(function (item) {
      var box = document.createElement("div");
      box.className = "gal-item";
      var img = document.createElement("img");
      img.src = item.src;
      img.alt = item.caption || "Kylia";
      img.onerror = function () {
        box.style.display = "none";
      };
      var tag = document.createElement("span");
      tag.className = "gal-tag";
      tag.textContent = item.category;
      box.appendChild(img);
      box.appendChild(tag);
      box.addEventListener("click", function () {
        var lb = document.getElementById("lightbox");
        var lbImg = document.getElementById("lightbox-img");
        var lbCap = document.getElementById("lightbox-cap");
        if (lb && lbImg && lbCap) {
          lbImg.src = item.src;
          lbCap.textContent = item.caption || "";
          lb.hidden = false;
        }
      });
      grid.appendChild(box);
    });
  }

  function renderPolaroids() {
    var strip = document.getElementById("polaroid-strip");
    if (!strip) return;
    strip.innerHTML = "";
    appData.photos.slice(0, 3).forEach(function (item) {
      var p = document.createElement("div");
      p.className = "polaroid";
      p.innerHTML =
        '<img src="' + item.src + '" alt="Kylia" onerror="this.parentElement.style.display=\'none\'" />' +
        '<div class="polaroid-cap">' + (item.caption || "Kylia") + "</div>";
      strip.appendChild(p);
    });
  }

  function detectGitHubRepo() {
    var host = window.location.hostname || "";
    if (!host.endsWith(".github.io")) return null;
    var owner = host.replace(".github.io", "");
    var parts = (window.location.pathname || "/").split("/").filter(Boolean);
    var repo = parts.length ? parts[0] : (owner + ".github.io");
    return { owner: owner, repo: repo };
  }

  function discoverRepoPhotos() {
    var gh = detectGitHubRepo();
    if (!gh) return Promise.resolve(null);
    var apiUrl = "https://api.github.com/repos/" + encodeURIComponent(gh.owner) + "/" + encodeURIComponent(gh.repo) + "/contents/";
    return fetch(apiUrl)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (items) {
        if (!Array.isArray(items)) return null;
        var imgs = items
          .filter(function (f) {
            return f && f.type === "file" && /\.(jpe?g|png|webp|gif)$/i.test(f.name);
          })
          .map(function (f) { return f.name; })
          .sort(function (a, b) {
            return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
          });
        return imgs.length ? buildPhotoObjects(imgs) : null;
      })
      .catch(function () { return null; });
  }

  Promise.all([
    discoverRepoPhotos(),
    fetch("./gallery-data.json").then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
  ]).then(function (results) {
    var repoPhotos = results[0];
    var jsonData = results[1];
    if (jsonData && Array.isArray(jsonData.compliments) && jsonData.compliments.length) {
      appData.compliments = jsonData.compliments;
    }
    if (repoPhotos && repoPhotos.length) {
      appData.photos = repoPhotos;
    } else if (jsonData && Array.isArray(jsonData.photos) && jsonData.photos.length) {
      appData.photos = jsonData.photos.map(function (p) {
        var cleanSrc = (p.src || "").replace(/^\.\/photos\//, "./");
        return { src: cleanSrc, category: p.category || "fav", caption: p.caption || "Kylia" };
      });
    }
    renderGallery("all");
    renderPolaroids();
  });

  document.querySelectorAll("#filter-row .pill").forEach(function (btn) {
    btn.addEventListener("click", function () {
      document.querySelectorAll("#filter-row .pill").forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      renderGallery(btn.getAttribute("data-filter"));
    });
  });

  var lbClose = document.getElementById("lightbox-close");
  var lb = document.getElementById("lightbox");
  if (lbClose && lb) lbClose.addEventListener("click", function () { lb.hidden = true; });
  if (lb) lb.addEventListener("click", function (e) { if (e.target === lb) lb.hidden = true; });

  // Box 2: 3-round personality quiz
  var questions = [
    { q: "What hits first when someone sees you?", opts: ["Your smile", "Your confidence", "Your whole vibe"] },
    { q: "Your unmatched superpower?", opts: ["Being cute & chaotic at once", "Making anyone laugh fast", "Looking unreal without trying"] },
    { q: "Tonight's birthday energy?", opts: ["Main character mode", "Cozy & spoiled", "A little bit of both"] }
  ];
  var qIdx = 0;

  function renderQuiz() {
    var stage = document.getElementById("quiz-stage");
    var res = document.getElementById("quiz-result");
    var restart = document.getElementById("quiz-restart-btn");
    if (!stage || !res) return;

    if (qIdx >= questions.length) {
      stage.innerHTML = "";
      res.hidden = false;
      res.innerHTML = "<strong>Verdict: 100% Unforgettable.</strong><br/>Honestly, every option was right about you, Kylia.";
      if (restart) restart.hidden = false;
      return;
    }

    res.hidden = true;
    if (restart) restart.hidden = true;
    var item = questions[qIdx];
    stage.innerHTML = '<div class="quiz-q">' + item.q + '</div><div class="quiz-opts"></div>';
    var optsWrap = stage.querySelector(".quiz-opts");
    item.opts.forEach(function (label) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "quiz-opt";
      b.textContent = label;
      b.addEventListener("click", function () {
        qIdx += 1;
        renderQuiz();
      });
      optsWrap.appendChild(b);
    });
  }
  renderQuiz();

  var qRestart = document.getElementById("quiz-restart-btn");
  if (qRestart) qRestart.addEventListener("click", function () { qIdx = 0; renderQuiz(); });

  // Box 3: Vault & Candle
  var vaultBtn = document.getElementById("vault-btn");
  var vaultInput = document.getElementById("vault-code");
  var vaultErr = document.getElementById("vault-error");
  var vaultLock = document.getElementById("vault-lock");
  var vaultOpen = document.getElementById("vault-open");

  if (vaultBtn && vaultInput) {
    vaultBtn.addEventListener("click", function () {
      if (vaultInput.value.trim() === VAULT_CODE) {
        if (vaultErr) vaultErr.hidden = true;
        if (vaultLock) vaultLock.hidden = true;
        if (vaultOpen) vaultOpen.hidden = false;
      } else {
        if (vaultErr) {
          vaultErr.hidden = false;
          vaultErr.textContent = "Not quite—hint: " + VAULT_CODE;
        }
      }
    });
  }

  var wishBtn = document.getElementById("wish-btn");
  var flame = document.getElementById("flame");
  var wishMsg = document.getElementById("wish-msg");
  if (wishBtn && flame) {
    wishBtn.addEventListener("click", function () {
      flame.classList.add("is-out");
      wishBtn.disabled = true;
      wishBtn.textContent = "Wish Sent ✨";
      if (wishMsg) {
        wishMsg.hidden = false;
        wishMsg.textContent = "Hope every single thing you wished for comes true this year, Kylia.";
      }
    });
  }

  // Box 4: Vinyl Audio
  var playBtn = document.getElementById("play-btn");
  var audio = document.getElementById("bg-audio");
  var disc = document.getElementById("vinyl-disc");
  var audioNote = document.getElementById("audio-note");
  if (playBtn && audio) {
    playBtn.addEventListener("click", function () {
      if (audio.paused) {
        audio.play().then(function () {
          playBtn.textContent = "Pause Track";
          if (disc) disc.classList.add("is-spinning");
          if (audioNote) audioNote.textContent = "Now playing";
        }).catch(function () {
          if (audioNote) audioNote.textContent = "Add kylia-song.mp3 to play";
        });
      } else {
        audio.pause();
        playBtn.textContent = "Play Track";
        if (disc) disc.classList.remove("is-spinning");
        if (audioNote) audioNote.textContent = "Paused";
      }
    });
  }

  // Box 5: Daily Compliment Jar
  var pullBtn = document.getElementById("pull-btn");
  var compText = document.getElementById("compliment-text");
  var lastIdx = -1;
  if (pullBtn && compText) {
    pullBtn.addEventListener("click", function () {
      var list = appData.compliments;
      if (!list.length) return;
      var idx = Math.floor(Math.random() * list.length);
      if (list.length > 1 && idx === lastIdx) idx = (idx + 1) % list.length;
      lastIdx = idx;
      compText.textContent = '"' + list[idx] + '"';
    });
  }
})();
