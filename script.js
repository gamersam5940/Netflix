// 1. SAMPLE MOVIE DATA
const movies = [
  {
    title: "Leo",
    category: "trending",
    meta: "97% Match • 2026 • Sci-Fi",
    desc: "A rogue racer hacks city traffic grids to win an underground championship.",
    poster: "images/Leo.png"
  },
  {
    title: "Endgame",
    category: "trending",
    meta: "95% Match • 2025 • Thriller",
    desc: "An AI researcher discovers hidden messages inside an ancient operating system.",
    poster: "images/Endgame.jpg"
  },
  {
    title: "Avengers",
    category: "trending",
    meta: "91% Match • 2026 • Mystery",
    desc: "Strange signals appear on a lone radio operator's console after 2 AM.",
    poster: "images/Avengers.jpeg"
  },
  {
    title: "Zero Latency",
    category: "trending",
    meta: "94% Match • 2026 • Documentary",
    desc: "Inside the high-stakes world of competitive esports finals.",
    poster: "images/Movie1.png"
  },
  {
    title: "Orbital Drop",
    category: "action",
    meta: "96% Match • 2026 • Action",
    desc: "A rescue crew has ninety minutes to repair a falling space station.",
    poster: "images/Movie2.png"
  },
  {
    title: "Shadow Protocol",
    category: "action",
    meta: "92% Match • 2025 • Action",
    desc: "An ex-agent goes off-grid when his own agency marks him as a target.",
    poster: "images/Movie3.png"
  },
  {
    title: "Neon Frontier",
    category: "action",
    meta: "89% Match • 2026 • Sci-Fi",
    desc: "Colonists on a distant moon defend their outpost from corporate mercenaries.",
    poster: "images/Movie4.png"
  },
  {
    title: "Iron Circuit",
    category: "action",
    meta: "93% Match • 2025 • Action",
    desc: "Two rival mechanics build a robot fighter to save their family garage.",
    poster: "images/Movie5.png"
  }
];

// 2. GRAB HTML ELEMENTS
const trendingRow = document.getElementById("trendingRow");
const actionRow = document.getElementById("actionRow");
const searchInput = document.getElementById("searchInput");
const modal = document.getElementById("movieModal");
const closeModal = document.getElementById("closeModal");
const heroPlayBtn = document.getElementById("heroPlayBtn");

// 3. HOME PAGE LOGIC (Only runs on index.html)
if (trendingRow && actionRow) {
  function renderMovies(movieList) {
    trendingRow.innerHTML = "";
    actionRow.innerHTML = "";

    movieList.forEach(function (movie) {
      const card = document.createElement("div");
      card.className = "movie-card";
      card.innerHTML = `
        <img src="${movie.poster}" alt="${movie.title}">
        <p>${movie.title}</p>
      `;

      card.addEventListener("click", function () {
        openModal(movie);
      });

      if (movie.category === "trending") {
        trendingRow.appendChild(card);
      } else {
        actionRow.appendChild(card);
      }
    });
  }

  function openModal(movie) {
    document.getElementById("modalTitle").textContent = movie.title;
    document.getElementById("modalMeta").textContent = movie.meta;
    document.getElementById("modalDesc").textContent = movie.desc;
    modal.style.display = "flex";
  }

  closeModal.addEventListener("click", function () {
    modal.style.display = "none";
  });

  heroPlayBtn.addEventListener("click", function () {
    openModal({
      title: "Stranger Code",
      meta: "99% Match • 2026 • Featured Original",
      desc: "When a junior developer accidentally deletes the production database, a team of engineers must restore the server before midnight."
    });
  });

  searchInput.addEventListener("input", function () {
    const query = searchInput.value.toLowerCase();
    const filtered = movies.filter(function (movie) {
      return movie.title.toLowerCase().includes(query);
    });
    renderMovies(filtered);
  });

  renderMovies(movies);
}

// 4. SETTINGS PAGE LOGIC (Only runs on settings.html)
const saveSettingsBtn = document.getElementById("saveSettingsBtn");

if (saveSettingsBtn) {
  const qualitySelect = document.getElementById("qualitySelect");
  const autoplayCheck = document.getElementById("autoplayCheck");
  const saveStatus = document.getElementById("saveStatus");

  // Load previously saved settings when page opens
  const savedQuality = localStorage.getItem("videoQuality");
  const savedAutoplay = localStorage.getItem("autoplay");

  if (savedQuality) {
    qualitySelect.value = savedQuality;
  }
  if (savedAutoplay !== null) {
    autoplayCheck.checked = savedAutoplay === "true";
  }

  // Save new choices when button is clicked
  saveSettingsBtn.addEventListener("click", function () {
    localStorage.setItem("videoQuality", qualitySelect.value);
    localStorage.setItem("autoplay", autoplayCheck.checked);
    saveStatus.textContent = "Settings saved!";
  });
}