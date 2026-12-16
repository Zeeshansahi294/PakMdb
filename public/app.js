/**
- PakMDB - Frontend Application Engine
- Handles Data Fetching, Interactive Modals, Reviews, Image Uploading,
- and the Instructor SQL Live Viva Console.
 */

// Application State
const state = {
  allMedia: [],
  filteredMedia: [],
  filters: { channels: [], genres: [], houses: [], languages: [] },
  users: [],
  currentUser: null,
  activeFilter: {
    type: 'All',
    channel: 'All',
    genre: 'All',
    search: '',
    sort: 'rating_desc'
  },
  selectedMediaId: null,
  uploadingMediaId: null,
  reviewScore: 10
};

// Preset SQL Questions for Academic Defense / Instructor Demonstration
const SQL_PRESETS = [
  {
    title: "1. IMDb Top Rated Dramas",
    concept: "INNER JOIN, GROUP BY, AVG, HAVING",
    explanation: "Computes average rating and review counts. Demonstrates multi-table aggregation across Media, Drama, and Review.",
    sql: `SELECT 
    m.media_id,
    m.title,
    d.channel,
    ROUND(AVG(r.rating_score), 1) AS average_rating,
    COUNT(r.review_id) AS total_reviews
FROM Media m
JOIN Drama d ON m.media_id = d.media_id
LEFT JOIN Review r ON m.media_id = r.media_id
GROUP BY m.media_id, m.title, d.channel
HAVING COUNT(r.review_id) > 0
ORDER BY average_rating DESC, total_reviews DESC;`
  },
  {
    title: "2. Cast & Crew of 'Humsafar'",
    concept: "3-Table INNER JOIN (Media -> Role -> Professional)",
    explanation: "Resolves many-to-many actor/director roles for a specific title using foreign keys and composite PK.",
    sql: `SELECT 
    m.title AS drama_title,
    p.first_name || ' ' || p.last_name AS professional_name,
    ro.role_type,
    COALESCE(ro.character_name, 'N/A') AS character_played
FROM Media m
JOIN Role ro ON m.media_id = ro.media_id
JOIN Professional p ON ro.prof_id = p.prof_id
WHERE m.title = 'Humsafar'
ORDER BY ro.role_type ASC, professional_name ASC;`
  },
  {
    title: "3. Channel Rating Comparison",
    concept: "GROUP BY Channel, Multi-table Aggregation",
    explanation: "Analyzes TV channel performance (Hum TV vs ARY vs Geo) by average rating and total episodes.",
    sql: `SELECT 
    d.channel,
    COUNT(DISTINCT d.media_id) AS total_dramas,
    SUM(d.total_episodes) AS total_episodes_broadcast,
    ROUND(AVG(r.rating_score), 2) AS average_channel_rating
FROM Drama d
JOIN Media m ON d.media_id = m.media_id
LEFT JOIN Review r ON m.media_id = r.media_id
GROUP BY d.channel
ORDER BY average_channel_rating DESC;`
  },
  {
    title: "4. Filter by Genre ('Romance')",
    concept: "Many-to-Many Junction (Media_Genre)",
    explanation: "Retrieves dramas mapped to the 'Romance' genre via the junction table.",
    sql: `SELECT 
    m.title,
    m.release_date,
    d.channel,
    g.genre_name
FROM Media m
JOIN Media_Genre mg ON m.media_id = mg.media_id
JOIN Genre g ON mg.genre_id = g.genre_id
JOIN Drama d ON m.media_id = d.media_id
WHERE g.genre_name = 'Romance'
ORDER BY m.release_date DESC;`
  },
  {
    title: "5. Award-Winning Dramas (> 1 Award)",
    concept: "HAVING Clause with Foreign Table Count",
    explanation: "Filters media titles having won more than 1 award at Lux Style Awards or Hum Awards.",
    sql: `SELECT 
    m.title,
    m.media_type,
    COUNT(a.award_id) AS total_awards_won
FROM Media m
JOIN Award a ON m.media_id = a.media_id
GROUP BY m.media_id, m.title, m.media_type
HAVING COUNT(a.award_id) > 1
ORDER BY total_awards_won DESC;`
  },
  {
    title: "6. Most Active Student Reviewers",
    concept: "Foreign Key JOIN User -> Review, GROUP BY",
    explanation: "Tracks user engagement by counting total reviews written and average score assigned.",
    sql: `SELECT 
    u.username,
    u.email,
    COUNT(r.review_id) AS total_reviews_written,
    ROUND(AVG(r.rating_score), 1) AS average_score_given
FROM User u
JOIN Review r ON u.user_id = r.user_id
GROUP BY u.user_id, u.username, u.email
ORDER BY total_reviews_written DESC;`
  },
  {
    title: "7. Media Subtypes Polymorphism",
    concept: "LEFT JOIN / Inheritance Model",
    explanation: "Demonstrates relational database normalization: Media supertype joined to Drama and Movie subtypes.",
    sql: `SELECT 
    m.media_id,
    m.title,
    m.media_type,
    d.channel AS tv_channel,
    d.total_episodes,
    mov.duration AS movie_duration_mins,
    mov.box_office AS movie_box_office_pkr
FROM Media m
LEFT JOIN Drama d ON m.media_id = d.media_id
LEFT JOIN Movie mov ON m.media_id = mov.media_id
ORDER BY m.media_type, m.title;`
  },
  {
    title: "8. Dramas Above Average Rating",
    concept: "Nested Scalar Subquery",
    explanation: "Selects dramas whose average rating exceeds the overall catalog average rating.",
    sql: `SELECT 
    m.title,
    ROUND(AVG(r.rating_score), 2) AS rating
FROM Media m
JOIN Review r ON m.media_id = r.media_id
GROUP BY m.media_id, m.title
HAVING AVG(r.rating_score) > (
    SELECT AVG(rating_score) FROM Review
)
ORDER BY rating DESC;`
  },
  {
    title: "9. Production House Catalog Count",
    concept: "LEFT OUTER JOIN with COUNT",
    explanation: "Lists production houses and their number of registered productions.",
    sql: `SELECT 
    ph.house_name,
    ph.established_year,
    COUNT(m.media_id) AS total_titles_produced
FROM ProductionHouse ph
LEFT JOIN Media m ON ph.house_id = m.house_id
GROUP BY ph.house_id, ph.house_name, ph.established_year
ORDER BY total_titles_produced DESC;`
  },
  {
    title: "10. User Watchlists ('Completed')",
    concept: "3-Table Watchlist JOIN",
    explanation: "Displays student watchlists filtered by watch_status = 'Completed'.",
    sql: `SELECT 
    u.username,
    m.title,
    w.watch_status,
    w.added_date
FROM Watchlist w
JOIN User u ON w.user_id = u.user_id
JOIN Media m ON w.media_id = m.media_id
WHERE w.watch_status = 'Completed'
ORDER BY w.added_date DESC;`
  }
];

// Initialize on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

async function initApp() {
  setupEventListeners();
  buildStarPicker();
  renderSqlPresets();

  // Load active student session from localStorage
  const savedStudent = localStorage.getItem('pakmdb_student');
  if (savedStudent) {
    try {
      state.currentUser = JSON.parse(savedStudent);
    } catch (e) {
      state.currentUser = null;
    }
  } else {
    state.currentUser = null;
  }
  updateAuthUI();

  await Promise.all([
    fetchFilters(),
    fetchStats(),
    fetchCatalog()
  ]);
}

// --------------------------------------------------------------------
// 1. DATA FETCHING
// --------------------------------------------------------------------
async function fetchCatalog() {
  try {
    const params = new URLSearchParams();
    if (state.activeFilter.type !== 'All' && state.activeFilter.type !== 'Top10') {
      params.append('type', state.activeFilter.type);
    }
    if (state.activeFilter.channel !== 'All') {
      params.append('channel', state.activeFilter.channel);
    }
    if (state.activeFilter.genre !== 'All') {
      params.append('genre', state.activeFilter.genre);
    }
    if (state.activeFilter.search) {
      params.append('search', state.activeFilter.search);
    }
    if (state.activeFilter.sort) {
      params.append('sort', state.activeFilter.sort);
    }

    const res = await fetch(`/api/media?${params.toString()}`);
    const data = await res.json();
    state.allMedia = data;

    renderHeroBillboard();
    renderTopRatedRow();
    renderMoviesRow();
    renderCatalogGrid();
  } catch (err) {
    console.error('Failed to fetch media:', err);
    showToast('Failed to load media catalog', 'error');
  }
}

async function fetchFilters() {
  try {
    const res = await fetch('/api/filters');
    const data = await res.json();
    state.filters = data;

    // Populate filter dropdowns
    const channelSelect = document.getElementById('filterChannel');
    if (channelSelect) {
      data.channels.forEach(ch => {
        const opt = document.createElement('option');
        opt.value = ch;
        opt.textContent = ch;
        channelSelect.appendChild(opt);
      });
    }

    const genreSelect = document.getElementById('filterGenre');
    if (genreSelect) {
      data.genres.forEach(g => {
        const opt = document.createElement('option');
        opt.value = g.genre_name;
        opt.textContent = g.genre_name;
        genreSelect.appendChild(opt);
      });
    }

    // Populate Add Media dropdowns
    const houseSelect = document.getElementById('newHouse');
    if (houseSelect) {
      data.houses.forEach(h => {
        const opt = document.createElement('option');
        opt.value = h.house_id;
        opt.textContent = `${h.house_name} (Est. ${h.established_year})`;
        houseSelect.appendChild(opt);
      });
    }

    const langSelect = document.getElementById('newLanguage');
    if (langSelect) {
      data.languages.forEach(l => {
        const opt = document.createElement('option');
        opt.value = l.language_id;
        opt.textContent = l.language_name;
        langSelect.appendChild(opt);
      });
    }

    // Populate Genre Checkboxes in Add Media
    const genreGrid = document.getElementById('genreCheckboxGrid');
    if (genreGrid) {
      genreGrid.innerHTML = data.genres.map(g => `
        <label class="checkbox-label">
          <input type="checkbox" name="genres" value="${g.genre_id}" />
          <span>${g.genre_name}</span>
        </label>
      `).join('');
    }

  } catch (err) {
    console.error('Failed to fetch filters:', err);
  }
}

function updateAuthUI() {
  const authLoggedOut = document.getElementById('authLoggedOut');
  const authLoggedIn = document.getElementById('authLoggedIn');
  const navUsername = document.getElementById('navUsername');
  const reviewFormContainer = document.getElementById('reviewFormContainer');
  const reviewLoginPrompt = document.getElementById('reviewLoginPrompt');
  const currentReviewerChip = document.getElementById('currentReviewerChip');

  if (state.currentUser) {
    if (authLoggedOut) authLoggedOut.style.display = 'none';
    if (authLoggedIn) authLoggedIn.style.display = 'flex';
    if (navUsername) navUsername.textContent = state.currentUser.username;

    if (reviewFormContainer) reviewFormContainer.style.display = 'block';
    if (reviewLoginPrompt) reviewLoginPrompt.style.display = 'none';
    if (currentReviewerChip) currentReviewerChip.textContent = state.currentUser.username;
  } else {
    if (authLoggedOut) authLoggedOut.style.display = 'flex';
    if (authLoggedIn) authLoggedIn.style.display = 'none';

    if (reviewFormContainer) reviewFormContainer.style.display = 'none';
    if (reviewLoginPrompt) reviewLoginPrompt.style.display = 'flex';
  }
}

function openAuthModal(tab = 'login') {
  const backdrop = document.getElementById('authModalBackdrop');
  if (backdrop) backdrop.style.display = 'flex';
  switchAuthTab(tab);
}

function closeAuthModal() {
  const backdrop = document.getElementById('authModalBackdrop');
  if (backdrop) backdrop.style.display = 'none';
}

function switchAuthTab(tab) {
  const tabLoginBtn = document.getElementById('tabLoginBtn');
  const tabSignupBtn = document.getElementById('tabSignupBtn');
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  if (tab === 'signup') {
    if (tabSignupBtn) tabSignupBtn.classList.add('active');
    if (tabLoginBtn) tabLoginBtn.classList.remove('active');
    if (signupForm) signupForm.style.display = 'block';
    if (loginForm) loginForm.style.display = 'none';
  } else {
    if (tabLoginBtn) tabLoginBtn.classList.add('active');
    if (tabSignupBtn) tabSignupBtn.classList.remove('active');
    if (loginForm) loginForm.style.display = 'block';
    if (signupForm) signupForm.style.display = 'none';
  }
}

async function handleLogin(e) {
  e.preventDefault();
  const identifier = document.getElementById('loginIdentifier').value.trim();
  if (!identifier) return;

  try {
    const res = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier })
    });
    const data = await res.json();
    if (data.success) {
      state.currentUser = data.user;
      localStorage.setItem('pakmdb_student', JSON.stringify(data.user));
      updateAuthUI();
      closeAuthModal();
      document.getElementById('loginForm').reset();
      showToast(`Welcome back, ${data.user.username}!`, 'success');
    } else {
      showToast(data.error || 'Login failed', 'error');
    }
  } catch (err) {
    console.error('Login error:', err);
    showToast('Network error during login', 'error');
  }
}

async function handleSignup(e) {
  e.preventDefault();
  const username = document.getElementById('signupUsername').value.trim();
  const email = document.getElementById('signupEmail').value.trim();
  if (!username || !email) return;

  try {
    const res = await fetch('/api/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, email })
    });
    const data = await res.json();
    if (data.success) {
      state.currentUser = data.user;
      localStorage.setItem('pakmdb_student', JSON.stringify(data.user));
      updateAuthUI();
      closeAuthModal();
      document.getElementById('signupForm').reset();
      showToast(`Account created! Welcome, ${data.user.username}!`, 'success');
    } else {
      showToast(data.error || 'Account creation failed', 'error');
    }
  } catch (err) {
    console.error('Signup error:', err);
    showToast('Network error during account registration', 'error');
  }
}

function logoutStudent() {
  state.currentUser = null;
  localStorage.removeItem('pakmdb_student');
  updateAuthUI();
  showToast('You have been logged out.', 'info');
}

async function fetchStats() {
  try {
    const res = await fetch('/api/stats');
    const stats = await res.json();
    const setStat = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    setStat('statDramas', stats.dramas);
    setStat('statMovies', stats.movies);
    setStat('statReviews', stats.reviews);
    setStat('statAwards', stats.awards);
    setStat('statChannels', stats.channels);
  } catch (err) {
    console.error('Failed to fetch stats:', err);
  }
}

// --------------------------------------------------------------------
// 2. RENDERING HERO BILLBOARD & ROWS
// --------------------------------------------------------------------
function renderHeroBillboard() {
  if (state.allMedia.length === 0) return;
  const featured = state.allMedia.find(m => m.title === 'Parizaad') || state.allMedia[0];

  const billboard = document.getElementById('heroBillboard');
  const bgImg = featured.backdrop_url || featured.poster_url;
  if (billboard) billboard.style.backgroundImage = `url('${bgImg}')`;

  document.getElementById('heroTitle').textContent = featured.title;
  document.getElementById('heroSynopsis').textContent = featured.synopsis;
  document.getElementById('heroChannel').textContent = featured.channel || featured.media_type;
  document.getElementById('heroRating').innerHTML = `<i class="fa-solid fa-star"></i> ${featured.average_rating ? featured.average_rating + ' / 10' : '9.5 / 10'}`;

  const year = new Date(featured.release_date).getFullYear();
  document.getElementById('heroMeta').innerHTML = `
    <span><i class="fa-regular fa-calendar"></i> ${year}</span>
    <span><i class="fa-solid fa-tv"></i> ${featured.total_episodes ? featured.total_episodes + ' Episodes' : featured.duration + ' mins'}</span>
    <span><i class="fa-solid fa-language"></i> ${featured.language_name}</span>
    <span><i class="fa-solid fa-building"></i> ${featured.house_name}</span>
  `;

  const detailsBtn = document.getElementById('heroDetailsBtn');
  if (detailsBtn) detailsBtn.onclick = () => openDetailModal(featured.media_id);

  const uploadBtn = document.getElementById('heroUploadPosterBtn');
  if (uploadBtn) uploadBtn.onclick = () => triggerPosterUpload(featured.media_id);
}

function renderTopRatedRow() {
  const container = document.getElementById('topRatedRow');
  if (!container) return;
  const dramas = state.allMedia
    .filter(m => m.media_type === 'Drama' && m.average_rating)
    .sort((a, b) => (b.average_rating || 0) - (a.average_rating || 0))
    .slice(0, 10);

  container.innerHTML = dramas.map((m, idx) => createMediaCardHtml(m, idx + 1)).join('');
}

function renderMoviesRow() {
  const container = document.getElementById('moviesRow');
  if (!container) return;
  const movies = state.allMedia.filter(m => m.media_type === 'Movie');
  container.innerHTML = movies.map(m => createMediaCardHtml(m)).join('');
}

function renderCatalogGrid() {
  const container = document.getElementById('allMediaGrid');
  const emptyState = document.getElementById('emptyState');
  if (!container) return;

  let list = [...state.allMedia];

  if (state.activeFilter.type === 'Top10') {
    list = list.filter(m => m.average_rating).sort((a, b) => b.average_rating - a.average_rating).slice(0, 10);
  }

  if (list.length === 0) {
    container.innerHTML = '';
    if (emptyState) emptyState.style.display = 'block';
  } else {
    if (emptyState) emptyState.style.display = 'none';
    container.innerHTML = list.map(m => createMediaCardHtml(m)).join('');
  }
}

function createMediaCardHtml(item, rank = null) {
  const year = new Date(item.release_date).getFullYear();
  const channelClass = item.channel === 'Hum TV' ? '' : (item.channel === 'ARY Digital' ? 'ary' : (item.channel === 'Geo Entertainment' ? 'geo' : 'movie'));
  const channelText = item.channel || item.media_type;
  const ratingText = item.average_rating ? `⭐ ${item.average_rating} (${item.total_reviews})` : 'Unrated';
  const durationText = item.total_episodes ? `${item.total_episodes} eps` : `${item.duration}m`;

  return `
    <div class="media-card" data-id="${item.media_id}" onclick="openDetailModal(${item.media_id})">
      <div class="card-poster-wrapper">
        ${rank ? `<div class="rank-badge">#${rank}</div>` : ''}
        <div class="card-top-badges">
          <span class="channel-pill ${channelClass}">${channelText}</span>
          <span class="rating-badge">${ratingText}</span>
        </div>
        <img 
          class="card-poster-img" 
          src="${item.poster_url || '/posters/default.jpg'}" 
          alt="${item.title}" 
          onerror="this.src='/posters/default.jpg'" 
        />
        <div class="card-quick-action" onclick="event.stopPropagation()">
          <button class="btn-card-action btn-card-primary" onclick="openDetailModal(${item.media_id})">
            <i class="fa-solid fa-circle-info"></i> View Details
          </button>
          <button class="btn-card-action btn-card-secondary" onclick="triggerPosterUpload(${item.media_id})">
            <i class="fa-solid fa-arrow-up-from-bracket"></i> Upload Poster
          </button>
        </div>
      </div>
      <div class="card-info">
        <h4 class="card-title" title="${item.title}">${item.title}</h4>
        <div class="card-meta">
          <span>${year}</span>
          <span>•</span>
          <span>${durationText}</span>
          <span>•</span>
          <span>${item.language_name || 'Urdu'}</span>
        </div>
        <div class="card-genres">
          ${(item.genres || []).slice(0, 2).map(g => `<span class="genre-tag">${g}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
}

// --------------------------------------------------------------------
// 3. DETAIL MODAL (Cast, Episodes, Reviews)
// --------------------------------------------------------------------
async function openDetailModal(mediaId) {
  state.selectedMediaId = mediaId;
  const backdrop = document.getElementById('detailModalBackdrop');
  if (backdrop) backdrop.style.display = 'flex';

  try {
    const res = await fetch(`/api/media/${mediaId}`);
    const media = await res.json();

    // Banner & Poster
    const heroBg = document.getElementById('modalHeroBg');
    if (heroBg) heroBg.style.backgroundImage = `url('${media.backdrop_url || media.poster_url}')`;

    const posterImg = document.getElementById('modalPoster');
    if (posterImg) posterImg.src = media.poster_url || '/posters/default.jpg';

    // Title & Badges
    document.getElementById('modalTitle').textContent = media.title;
    document.getElementById('modalSynopsis').textContent = media.synopsis;

    const badges = document.getElementById('modalBadges');
    badges.innerHTML = `
      <span class="channel-pill">${media.channel || media.media_type}</span>
      ${media.genres.map(g => `<span class="genre-tag">${g.genre_name}</span>`).join('')}
    `;

    // Ratings Bar
    document.getElementById('modalRatingScore').textContent = media.average_rating || 'N/A';
    document.getElementById('modalVotesCount').textContent = `(${media.total_reviews} reviews)`;

    const year = new Date(media.release_date).getFullYear();
    const quickMeta = document.getElementById('modalQuickMeta');
    quickMeta.innerHTML = `
      <span><i class="fa-regular fa-calendar"></i> ${year}</span>
      <span><i class="fa-solid fa-tv"></i> ${media.total_episodes ? media.total_episodes + ' Episodes' : media.duration + ' mins'}</span>
      <span><i class="fa-solid fa-building"></i> ${media.house_name}</span>
      <span><i class="fa-solid fa-language"></i> ${media.language_name}</span>
      ${media.box_office ? `<span><i class="fa-solid fa-coins"></i> Box Office: PKR ${(media.box_office / 10000000).toFixed(1)} Crore</span>` : ''}
    `;

    // Cast & Crew (Textual representation with role icons - zero actor images needed)
    const castGrid = document.getElementById('modalCastGrid');
    if (media.cast && media.cast.length > 0) {
      castGrid.innerHTML = media.cast.map(c => {
        let icon = 'fa-user';
        let roleClass = '';
        if (c.role_type === 'Director') {
          icon = 'fa-clapperboard';
          roleClass = 'director';
        } else if (c.role_type === 'Writer') {
          icon = 'fa-pen-nib';
          roleClass = 'writer';
        }

        return `
          <div class="cast-card">
            <div class="cast-role-icon ${roleClass}">
              <i class="fa-solid ${icon}"></i>
            </div>
            <div class="cast-details">
              <span class="cast-name">${c.first_name} ${c.last_name}</span>
              <div class="cast-subtext">
                <span class="cast-role-badge">${c.role_type}</span>
                ${c.character_name ? `<span class="cast-character">as <strong>${c.character_name}</strong></span>` : ''}
              </div>
            </div>
          </div>
        `;
      }).join('');
    } else {
      castGrid.innerHTML = '<p class="text-muted">No cast information listed yet.</p>';
    }

    // Awards
    const awardsWrap = document.getElementById('awardsSectionWrap');
    const awardsList = document.getElementById('modalAwardsList');
    if (media.awards && media.awards.length > 0) {
      awardsWrap.style.display = 'block';
      awardsList.innerHTML = media.awards.map(a => `
        <div class="award-badge">
          <i class="fa-solid fa-trophy"></i>
          <span><strong>${a.award_name} (${a.year})</strong>: ${a.category}</span>
        </div>
      `).join('');
    } else {
      awardsWrap.style.display = 'none';
    }

    // Episodes
    const epWrap = document.getElementById('episodesSectionWrap');
    const epList = document.getElementById('modalEpisodesList');
    if (media.episodes && media.episodes.length > 0) {
      epWrap.style.display = 'block';
      epList.innerHTML = media.episodes.map(e => `
        <div class="episode-item">
          <div>
            <span class="ep-num">Ep ${e.episode_number}</span>
            <span class="ep-title">${e.episode_title}</span>
          </div>
          <span class="ep-date">${e.on_air_date || ''}</span>
        </div>
      `).join('');
    } else {
      epWrap.style.display = 'none';
    }

    // Reviews List
    renderModalReviews(media.reviews);

  } catch (err) {
    console.error('Failed to load media detail:', err);
    showToast('Failed to load details', 'error');
  }
}

function renderModalReviews(reviews = []) {
  const badge = document.getElementById('modalReviewsBadge');
  badge.textContent = `${reviews.length} Student Reviews`;

  const list = document.getElementById('modalReviewsList');
  if (reviews.length === 0) {
    list.innerHTML = '<p style="color: var(--text-dim); text-align: center; padding: 20px;">No reviews yet. Be the first student to review this title!</p>';
    return;
  }

  list.innerHTML = reviews.map(r => `
    <div class="review-card">
      <div class="review-card-head">
        <span class="review-author"><i class="fa-regular fa-user"></i> ${r.username}</span>
        <span class="review-score-badge">⭐ ${r.rating_score} / 10</span>
      </div>
      <p class="review-card-body">${r.review_text}</p>
      <div class="review-date">${new Date(r.review_date).toLocaleDateString()}</div>
    </div>
  `).join('');
}

function closeDetailModal() {
  const backdrop = document.getElementById('detailModalBackdrop');
  if (backdrop) backdrop.style.display = 'none';
  state.selectedMediaId = null;
}

// --------------------------------------------------------------------
// 4. SUBMIT REVIEW
// --------------------------------------------------------------------
function buildStarPicker() {
  const container = document.getElementById('starPicker');
  if (!container) return;
  container.innerHTML = '';
  for (let i = 1; i <= 10; i++) {
    const star = document.createElement('i');
    star.className = `fa-solid fa-star star-item ${i <= 10 ? 'active' : ''}`;
    star.dataset.score = i;
    star.addEventListener('click', () => setStarScore(i));
    star.addEventListener('mouseenter', () => highlightStars(i));
    star.addEventListener('mouseleave', () => resetStarHighlight());
    container.appendChild(star);
  }
}

function setStarScore(score) {
  state.reviewScore = score;
  const display = document.getElementById('selectedScoreDisplay');
  if (display) display.textContent = `⭐ ${score} / 10`;
  resetStarHighlight();
}

function highlightStars(score) {
  const stars = document.querySelectorAll('.star-item');
  stars.forEach((s, idx) => {
    s.classList.toggle('hover', idx < score);
  });
}

function resetStarHighlight() {
  const stars = document.querySelectorAll('.star-item');
  stars.forEach((s, idx) => {
    s.classList.remove('hover');
    s.classList.toggle('active', idx < state.reviewScore);
  });
}

async function submitReview(e) {
  e.preventDefault();
  if (!state.selectedMediaId || !state.currentUser) {
    showToast('Please Sign In or Create an Account first to review.', 'error');
    return;
  }

  const comments = document.getElementById('reviewComments').value.trim();
  if (!comments) return;

  try {
    const res = await fetch('/api/reviews', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        media_id: state.selectedMediaId,
        user_id: state.currentUser.user_id,
        rating_score: state.reviewScore,
        review_text: comments
      })
    });

    const data = await res.json();
    if (data.success) {
      showToast('Review submitted successfully!', 'success');
      document.getElementById('reviewComments').value = '';
      await openDetailModal(state.selectedMediaId);
      await fetchCatalog();
      await fetchStats();
    } else {
      showToast(data.error || 'Failed to submit review', 'error');
    }
  } catch (err) {
    console.error('Error submitting review:', err);
    showToast('Network error while saving review', 'error');
  }
}

// --------------------------------------------------------------------
// 5. DIRECT POSTER UPLOAD FROM PC (WINDOWS FILE PICKER)
// --------------------------------------------------------------------
function triggerPosterUpload(mediaId) {
  state.uploadingMediaId = mediaId;
  const fileInput = document.getElementById('globalPosterFileInput');
  if (fileInput) {
    fileInput.value = '';
    fileInput.click();
  }
}

function triggerPosterUploadFromDetail() {
  if (state.selectedMediaId) {
    triggerPosterUpload(state.selectedMediaId);
  }
}

function openPosterModal(mediaId, posterUrl = '', backdropUrl = '') {
  const backdrop = document.getElementById('posterModalBackdrop');
  if (!backdrop) return;
  document.getElementById('posterMediaId').value = mediaId;
  document.getElementById('inputPosterUrl').value = posterUrl;
  document.getElementById('inputBackdropUrl').value = backdropUrl;
  document.getElementById('livePreviewImg').src = posterUrl || '/posters/default.jpg';
  backdrop.style.display = 'flex';
}

function openPosterModalFromDetail() {
  if (!state.selectedMediaId) return;
  const item = state.allMedia.find(m => m.media_id === state.selectedMediaId);
  openPosterModal(state.selectedMediaId, item ? item.poster_url : '', item ? item.backdrop_url : '');
}

function closePosterModal() {
  const backdrop = document.getElementById('posterModalBackdrop');
  if (backdrop) backdrop.style.display = 'none';
}

async function savePosterUrl(e) {
  e.preventDefault();
  const mediaId = document.getElementById('posterMediaId').value;
  const posterUrl = document.getElementById('inputPosterUrl').value.trim();
  const backdropUrl = document.getElementById('inputBackdropUrl').value.trim();

  try {
    const res = await fetch(`/api/media/${mediaId}/poster`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        poster_url: posterUrl,
        backdrop_url: backdropUrl
      })
    });

    const data = await res.json();
    if (data.success) {
      showToast('Drama poster link updated successfully!', 'success');
      closePosterModal();
      await fetchCatalog();
      if (state.selectedMediaId) {
        await openDetailModal(state.selectedMediaId);
      }
    } else {
      showToast(data.error || 'Failed to update image URL', 'error');
    }
  } catch (err) {
    console.error('Error updating poster:', err);
    showToast('Failed to update poster URL', 'error');
  }
}

// --------------------------------------------------------------------
// 6. ADD NEW DRAMA / MOVIE MODAL
// --------------------------------------------------------------------
function openAddMediaModal() {
  const backdrop = document.getElementById('addMediaModalBackdrop');
  if (backdrop) backdrop.style.display = 'flex';
}

function closeAddMediaModal() {
  const backdrop = document.getElementById('addMediaModalBackdrop');
  if (backdrop) backdrop.style.display = 'none';
}

function toggleMediaTypeFields() {
  const type = document.getElementById('newMediaType').value;
  const dramaFields = document.getElementById('dramaFields');
  const movieFields = document.getElementById('movieFields');

  if (type === 'Drama') {
    if (dramaFields) dramaFields.style.display = 'grid';
    if (movieFields) movieFields.style.display = 'none';
  } else {
    if (dramaFields) dramaFields.style.display = 'none';
    if (movieFields) movieFields.style.display = 'grid';
  }
}

async function submitAddMedia(e) {
  e.preventDefault();

  const title = document.getElementById('newTitle').value.trim();
  const media_type = document.getElementById('newMediaType').value;
  const house_id = parseInt(document.getElementById('newHouse').value, 10);
  const language_id = parseInt(document.getElementById('newLanguage').value, 10);
  const release_date = document.getElementById('newReleaseDate').value;
  const synopsis = document.getElementById('newSynopsis').value.trim();
  const posterEl = document.getElementById('newPosterUrl');
  const backdropEl = document.getElementById('newBackdropUrl');
  const poster_url = posterEl ? posterEl.value.trim() : '/posters/default.jpg';
  const backdrop_url = backdropEl ? backdropEl.value.trim() : '';

  const genreCheckboxes = document.querySelectorAll('input[name="genres"]:checked');
  const genre_ids = Array.from(genreCheckboxes).map(cb => parseInt(cb.value, 10));

  const payload = {
    title,
    media_type,
    house_id,
    language_id,
    release_date,
    synopsis,
    genre_ids,
    poster_url,
    backdrop_url
  };

  if (media_type === 'Drama') {
    payload.channel = document.getElementById('newChannel').value.trim() || 'Hum TV';
    payload.total_episodes = parseInt(document.getElementById('newEpisodes').value, 10) || 20;
  } else {
    payload.duration = parseInt(document.getElementById('newDuration').value, 10) || 120;
    payload.box_office = parseInt(document.getElementById('newBoxOffice').value, 10) || 0;
  }

  try {
    const res = await fetch('/api/media', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (data.success) {
      showToast('Media added to PakMDB database!', 'success');
      closeAddMediaModal();
      document.getElementById('addMediaForm').reset();
      await fetchCatalog();
      await fetchStats();
      await fetchFilters();
    } else {
      showToast(data.error || 'Failed to add media', 'error');
    }
  } catch (err) {
    console.error('Error adding media:', err);
    showToast('Failed to add media title', 'error');
  }
}

// --------------------------------------------------------------------
// 7. INSTRUCTOR SQL DEFENSE LIVE CONSOLE
// --------------------------------------------------------------------
function openSqlModal() {
  const backdrop = document.getElementById('sqlModalBackdrop');
  if (backdrop) backdrop.style.display = 'flex';
  const sqlInput = document.getElementById('sqlQueryInput');
  if (sqlInput && !sqlInput.value.trim()) {
    selectSqlPreset(0);
  }
}

function closeSqlModal() {
  const backdrop = document.getElementById('sqlModalBackdrop');
  if (backdrop) backdrop.style.display = 'none';
}

function renderSqlPresets() {
  const container = document.getElementById('presetButtonsList');
  if (!container) return;
  container.innerHTML = SQL_PRESETS.map((preset, idx) => `
    <button class="btn-preset-query ${idx === 0 ? 'active' : ''}" onclick="selectSqlPreset(${idx})">
      <span class="preset-title">${preset.title}</span>
      <span class="preset-concept">${preset.concept}</span>
    </button>
  `).join('');
}

function selectSqlPreset(index) {
  const preset = SQL_PRESETS[index];
  if (!preset) return;

  const buttons = document.querySelectorAll('.btn-preset-query');
  buttons.forEach((b, idx) => b.classList.toggle('active', idx === index));

  document.getElementById('sqlQueryInput').value = preset.sql;
  document.getElementById('sqlConceptTag').textContent = `SQL Concepts: ${preset.concept}`;
  document.getElementById('sqlExplanationText').textContent = preset.explanation;

  runCustomSql();
}

async function runCustomSql() {
  const query = document.getElementById('sqlQueryInput').value.trim();
  const outputWrap = document.getElementById('sqlOutputTableWrap');
  const metaTag = document.getElementById('sqlExecutionMeta');

  if (!query) {
    showToast('Please type a SQL query to execute', 'error');
    return;
  }

  outputWrap.innerHTML = '<div class="table-placeholder"><i class="fa-solid fa-spinner fa-spin"></i><p>Executing ANSI SQL query...</p></div>';

  try {
    const res = await fetch('/api/execute-sql', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query })
    });

    const data = await res.json();

    if (!data.success) {
      metaTag.textContent = '❌ Error';
      outputWrap.innerHTML = `
        <div style="padding: 16px; background: rgba(239, 68, 68, 0.15); border: 1px solid rgba(239, 68, 68, 0.4); border-radius: 8px; color: #fca5a5;">
          <strong>SQL Execution Error:</strong><br/>
          <code>${data.error}</code>
        </div>
      `;
      return;
    }

    metaTag.textContent = `⚡ ${data.rowCount} rows in ${data.executionTimeMs}ms`;

    if (data.rows.length === 0) {
      outputWrap.innerHTML = '<div class="table-placeholder"><i class="fa-regular fa-folder-open"></i><p>Query executed successfully: 0 rows returned.</p></div>';
      return;
    }

    let tableHtml = '<table class="sql-table"><thead><tr>';
    data.columns.forEach(col => {
      tableHtml += `<th>${col}</th>`;
    });
    tableHtml += '</tr></thead><tbody>';

    data.rows.forEach(row => {
      tableHtml += '<tr>';
      data.columns.forEach(col => {
        const val = row[col] === null ? '<span style="color: #6b7280;">NULL</span>' : row[col];
        tableHtml += `<td>${val}</td>`;
      });
      tableHtml += '</tr>';
    });

    tableHtml += '</tbody></table>';
    outputWrap.innerHTML = tableHtml;

  } catch (err) {
    console.error('SQL Execution failed:', err);
    outputWrap.innerHTML = '<div class="table-placeholder"><p style="color: #f87171;">Failed to connect to backend SQL runner.</p></div>';
  }
}

// --------------------------------------------------------------------
// 8. EVENT LISTENERS & FILTER HELPERS
// --------------------------------------------------------------------
function setupEventListeners() {
  // Live Search
  const searchInput = document.getElementById('searchInput');
  const clearBtn = document.getElementById('clearSearchBtn');

  let searchTimeout = null;
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const val = e.target.value;
      if (clearBtn) clearBtn.style.display = val ? 'block' : 'none';

      clearTimeout(searchTimeout);
      searchTimeout = setTimeout(() => {
        state.activeFilter.search = val;
        fetchCatalog();
      }, 250);
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      if (searchInput) searchInput.value = '';
      clearBtn.style.display = 'none';
      state.activeFilter.search = '';
      fetchCatalog();
    });
  }

  // Filter Dropdowns
  const filterType = document.getElementById('filterType');
  if (filterType) {
    filterType.addEventListener('change', (e) => {
      state.activeFilter.type = e.target.value;
      updatePillsHighlight();
      fetchCatalog();
    });
  }

  const filterChannel = document.getElementById('filterChannel');
  if (filterChannel) {
    filterChannel.addEventListener('change', (e) => {
      state.activeFilter.channel = e.target.value;
      updatePillsHighlight();
      fetchCatalog();
    });
  }

  const filterGenre = document.getElementById('filterGenre');
  if (filterGenre) {
    filterGenre.addEventListener('change', (e) => {
      state.activeFilter.genre = e.target.value;
      fetchCatalog();
    });
  }

  const sortBy = document.getElementById('sortBy');
  if (sortBy) {
    sortBy.addEventListener('change', (e) => {
      state.activeFilter.sort = e.target.value;
      fetchCatalog();
    });
  }

  // Quick Pills
  const pills = document.querySelectorAll('#quickFilterPills .pill');
  pills.forEach(pill => {
    pill.addEventListener('click', () => {
      pills.forEach(p => p.classList.remove('active'));
      pill.classList.add('active');

      const pillType = pill.dataset.type;
      const pillChannel = pill.dataset.channel;

      if (pillType) {
        state.activeFilter.type = pillType;
        state.activeFilter.channel = 'All';
        if (filterType) filterType.value = (pillType === 'Top10' ? 'All' : pillType);
        if (filterChannel) filterChannel.value = 'All';
      } else if (pillChannel) {
        state.activeFilter.channel = pillChannel;
        state.activeFilter.type = 'Drama';
        if (filterType) filterType.value = 'Drama';
        if (filterChannel) filterChannel.value = pillChannel;
      }

      fetchCatalog();
    });
  });

  // Global Poster File Upload from PC
  const fileInput = document.getElementById('globalPosterFileInput');
  if (fileInput) {
    fileInput.addEventListener('change', async (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file || !state.uploadingMediaId) return;

      const validExts = ['.jpg', '.jpeg', '.png', '.webp'];
      const ext = '.' + file.name.split('.').pop().toLowerCase();
      if (!validExts.includes(ext)) {
        showToast('Please select an image file (.jpg, .jpeg, .png, .webp)', 'error');
        return;
      }

      const formData = new FormData();
      formData.append('poster', file);

      showToast('Uploading poster from PC...', 'info');

      try {
        const res = await fetch(`/api/media/${state.uploadingMediaId}/upload-poster`, {
          method: 'POST',
          body: formData
        });

        const data = await res.json();
        if (data.success) {
          const newUrl = data.poster_url;
          showToast('Poster uploaded successfully!', 'success');

          const target = state.allMedia.find(m => m.media_id === state.uploadingMediaId);
          if (target) {
            target.poster_url = newUrl;
          }

          const cardImages = document.querySelectorAll(`.media-card[data-id="${state.uploadingMediaId}"] .card-poster-img`);
          cardImages.forEach(img => { img.src = newUrl; });

          if (state.selectedMediaId === state.uploadingMediaId) {
            const modalPoster = document.getElementById('modalPoster');
            if (modalPoster) modalPoster.src = newUrl;
          }

          const featured = state.allMedia.find(m => m.title === 'Parizaad') || state.allMedia[0];
          if (featured && featured.media_id === state.uploadingMediaId) {
            const billboard = document.getElementById('heroBillboard');
            if (billboard) billboard.style.backgroundImage = `url('${newUrl}')`;
          }

          renderTopRatedRow();
          renderMoviesRow();
          renderCatalogGrid();
        } else {
          showToast(data.error || 'Failed to upload poster', 'error');
        }
      } catch (err) {
        console.error('Poster upload failed:', err);
        showToast('Network error while uploading poster', 'error');
      }
    });
  }

  // Top-Bar Action Buttons
  const openSqlConsoleBtn = document.getElementById('openSqlConsoleBtn');
  if (openSqlConsoleBtn) {
    openSqlConsoleBtn.addEventListener('click', openSqlModal);
  }

  const openAddMediaBtn = document.getElementById('openAddMediaBtn');
  if (openAddMediaBtn) {
    openAddMediaBtn.addEventListener('click', openAddMediaModal);
  }

  // Optional Poster URL preview listener
  const inputPosterUrl = document.getElementById('inputPosterUrl');
  if (inputPosterUrl) {
    inputPosterUrl.addEventListener('input', (e) => {
      const preview = document.getElementById('livePreviewImg');
      if (preview) preview.src = e.target.value;
    });
  }
}

function updateCurrentReviewerChip() {
  const chip = document.getElementById('currentReviewerChip');
  if (state.currentUser && chip) {
    chip.textContent = state.currentUser.username;
  }
}

function updatePillsHighlight() {
  const pills = document.querySelectorAll('#quickFilterPills .pill');
  pills.forEach(p => {
    if (state.activeFilter.channel !== 'All') {
      p.classList.toggle('active', p.dataset.channel === state.activeFilter.channel);
    } else {
      p.classList.toggle('active', p.dataset.type === state.activeFilter.type);
    }
  });
}

function resetAllFilters() {
  state.activeFilter = {
    type: 'All',
    channel: 'All',
    genre: 'All',
    search: '',
    sort: 'rating_desc'
  };

  document.getElementById('searchInput').value = '';
  document.getElementById('filterType').value = 'All';
  document.getElementById('filterChannel').value = 'All';
  document.getElementById('filterGenre').value = 'All';
  document.getElementById('sortBy').value = 'rating_desc';

  updatePillsHighlight();
  fetchCatalog();
}

function showToast(message, type = 'info') {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.className = `toast show ${type}`;

  setTimeout(() => {
    toast.className = 'toast';
  }, 3500);
}