// ─── PAGE NAVIGATION ───────────────────────────────────────────
function showPage(pageId) {
  const pages = ['page-home', 'page-about', 'page-contact'];
  pages.forEach(id => {
    document.getElementById(id).style.display = id === pageId ? 'block' : 'none';
  });
}

// ─── SEARCH ────────────────────────────────────────────────────
function handleSearch() {
  const keyword = document.getElementById('search-input').value.toLowerCase().trim();
  const resultsSection = document.getElementById('results');
  resultsSection.innerHTML = '';

  if (!keyword) return;

  fetch('travel_recommendation.json')
    .then(response => response.json())
    .then(data => {
      console.log('Data loaded:', data);

      let results = [];

      if (keyword === 'beach' || keyword === 'beaches') {
        results = data.beaches;
      } else if (keyword === 'temple' || keyword === 'temples') {
        results = data.temples;
      } else if (keyword === 'country' || keyword === 'countries') {
        results = data.countries;
      } else {
        // Search by country name
        const allItems = [...data.beaches, ...data.temples, ...data.countries];
        results = allItems.filter(item =>
          item.name.toLowerCase().includes(keyword)
        );
      }

      if (results.length === 0) {
        resultsSection.innerHTML = '<p style="padding:20px; font-size:1.1rem;">No results found. Try "beach", "temple", or "country".</p>';
        return;
      }

      results.forEach(place => {
        const localTime = getLocalTime(place.timeZone);
        const card = document.createElement('div');
        card.classList.add('result-card');
        card.innerHTML = `
          <img src="${place.imageUrl}" alt="${place.name}" />
          <div class="result-card-body">
            <h3>${place.name}</h3>
            <p>${place.description}</p>
            <p class="local-time">🕐 Local Time: ${localTime}</p>
          </div>
        `;
        resultsSection.appendChild(card);
      });
    })
    .catch(error => {
      console.error('Error fetching data:', error);
      resultsSection.innerHTML = '<p style="padding:20px;">Error loading data. Make sure travel_recommendation.json is in the same folder.</p>';
    });
}

// ─── CLEAR / RESET ─────────────────────────────────────────────
function clearResults() {
  document.getElementById('results').innerHTML = '';
  document.getElementById('search-input').value = '';
}

// ─── LOCAL TIME (Task 10) ──────────────────────────────────────
function getLocalTime(timeZone) {
  const options = {
    timeZone: timeZone,
    hour12: true,
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric'
  };
  return new Date().toLocaleTimeString('en-US', options);
}

// ─── CONTACT FORM ──────────────────────────────────────────────
function submitForm() {
  const name = document.getElementById('contact-name').value.trim();
  const email = document.getElementById('contact-email').value.trim();
  const message = document.getElementById('contact-message').value.trim();

  if (!name || !email || !message) {
    alert('Please fill in all fields.');
    return;
  }

  document.getElementById('form-success').style.display = 'block';
  document.getElementById('contact-name').value = '';
  document.getElementById('contact-email').value = '';
  document.getElementById('contact-message').value = '';
}